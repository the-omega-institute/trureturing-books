"""Behaviour at the native FILEMAP and release evidence boundaries."""
import json
import os
import subprocess
import tempfile
import unittest
from pathlib import Path
from textwrap import dedent
from unittest.mock import patch

from ci import harness_accept as accept, harness_check as check, testing


class Tree:
    def __init__(self, rows, *files):
        self.data = {check.REGISTRY: {"schema_version": 2, "files": [row(check.REGISTRY), *rows]}}
        self.files = {check.REGISTRY, *files}

    def json(self, path):
        return self.data[path]

    def read(self, path):
        return json.dumps(self.data[path])


def row(path, target="test:tbook"):
    return {"path": path, "owner": "template", "cost": "unmeasured",
            "edges": [{"kind": "test-execution", "to": target}]}


class FilemapTests(unittest.TestCase):
    def test_manual_harness_recovery_requires_the_open_pull_request_merge_tree(self):
        workflow = (check.ROOT / ".github/workflows/check.yml").read_text()

        def script_for(name):
            step = workflow.split(f"      - name: {name}\n", 1)[1]
            body = step.split("        run: |\n", 1)[1]
            return dedent(body.split("\n      - ", 1)[0].split("\n  setup:", 1)[0])

        resolver = script_for("Resolve the pull request for a manual rerun")
        require_tree = script_for("Require a resolved merge tree for a manual rerun")
        verify_tree = script_for("Verify the pull request merge tree for a manual rerun")
        check_filemap = script_for("Check the book FILEMAP for this change")
        stubs = r"""
gh() { printf '%s\n' "$PR_DETAILS"; }
git() {
    case "$*" in
        "rev-list --parents -n 1 HEAD") printf '%s\n' "$MERGE_PARENTS" ;;
        "merge-base --is-ancestor $EXPECTED_BASE origin/main") [[ "$BASE_MATCHES" == true ]] ;;
        "rev-parse HEAD^1") echo base ;;
        "rev-parse HEAD") echo "$EXPECTED_MERGE" ;;
        *) return 1 ;;
    esac
}
mise() { printf '%s\n' "$*"; }
"""
        with tempfile.TemporaryDirectory() as temporary:
            output = Path(temporary) / "output"
            base_sha = "a" * 40
            merge_sha = "c" * 40
            metadata = dict(
                DEFAULT_BRANCH="main", GITHUB_REF_TYPE="branch", PR_NUMBER="17",
                GITHUB_REPOSITORY="owner/repo", GITHUB_REF_NAME="feature", GITHUB_SHA="head",
                GITHUB_OUTPUT=str(output), GITHUB_EVENT_NAME="workflow_dispatch", BEFORE="",
                PR_DETAILS=f"open\tmain\t{base_sha}\towner/repo\tfeature\thead\t{merge_sha}",
                MERGE_PARENTS=f"{merge_sha} {base_sha} head", BASE_MATCHES="true",
                EXPECTED_BASE=base_sha, EXPECTED_MERGE=merge_sha,
            )

            def run(script, **overrides):
                return subprocess.run(
                    ["bash", "-eu", "-o", "pipefail", "-c", stubs + script],
                    env={**os.environ, **metadata, **overrides}, capture_output=True, text=True,
                )

            self.assertEqual(run(resolver).returncode, 0)
            self.assertEqual(output.read_text(), f"merge-sha={merge_sha}\nbase-sha={base_sha}\n")
            for details in (f"closed\tmain\t{base_sha}\towner/repo\tfeature\thead\t{merge_sha}",
                            f"open\tdev\t{base_sha}\towner/repo\tfeature\thead\t{merge_sha}",
                            f"open\tmain\t{base_sha}\tother/repo\tfeature\thead\t{merge_sha}",
                            f"open\tmain\t{base_sha}\towner/repo\tother\thead\t{merge_sha}",
                            f"open\tmain\t{base_sha}\towner/repo\tfeature\tstale\t{merge_sha}",
                            f"open\tmain\tbad-base\towner/repo\tfeature\thead\t{merge_sha}",
                            f"open\tmain\t{base_sha}\towner/repo\tfeature\thead\tbad-merge"):
                with self.subTest(details=details):
                    self.assertNotEqual(run(resolver, PR_DETAILS=details).returncode, 0)
            self.assertNotEqual(run(resolver, GITHUB_REF_TYPE="tag").returncode, 0)
            self.assertNotEqual(run(resolver, PR_NUMBER="../17").returncode, 0)
            self.assertEqual(run(require_tree, RESOLVER_RESULT="success").returncode, 0)
            self.assertNotEqual(run(require_tree, RESOLVER_RESULT="failure").returncode, 0)
            self.assertEqual(run(verify_tree).returncode, 0)
            self.assertNotEqual(run(verify_tree, MERGE_PARENTS=f"{merge_sha} {base_sha} stale").returncode, 0)
            self.assertNotEqual(run(verify_tree, MERGE_PARENTS=f"{merge_sha} {base_sha} head extra").returncode, 0)
            stale_base = "b" * 40
            self.assertNotEqual(run(verify_tree, MERGE_PARENTS=f"{merge_sha} {stale_base} head").returncode, 0)
            self.assertNotEqual(run(verify_tree, MERGE_PARENTS=f"other {base_sha} head").returncode, 0)
            self.assertNotEqual(run(verify_tree, BASE_MATCHES="false").returncode, 0)
            invocation = run(check_filemap)
            self.assertEqual(invocation.returncode, 0, invocation.stderr)
            self.assertEqual(invocation.stdout, f"run harness-check --ci --base base --head {merge_sha}\n")

    def test_changed_edges_and_deleted_files_reach_the_native_judge(self):
        added = "pages/developer/index.html"
        old = Tree([row("old"), row("shared")], "old", "shared")
        new = Tree([row("shared", "test:template-manifest"), row(added)], "shared", added)
        with patch.object(check.subprocess, "run") as run:
            run.return_value.stdout = '{"selected_tests":["test:tbook","test:template-manifest"]}'
            result = check.selection(old, new, [check.REGISTRY, "old", added])
        self.assertEqual(run.call_args.args[0], ["chrono-judge-filemap", "closure-v1"])
        query = json.loads(run.call_args.kwargs["input"])
        self.assertEqual({s["id"] for s in query["seeds"]}, {check.REGISTRY, "old", "shared", added})
        self.assertIn({"from":"file:old","kind":"test-execution","to":"test:tbook"}, query["base"])
        self.assertIn({"from":"file:" + added,"kind":"test-execution","to":"test:tbook"}, query["candidate"])
        self.assertEqual(len(result["selected_tests"]), 2)

    def test_sibling_only_change_uses_each_endpoint_view_and_seeds_the_changed_row(self):
        source = ".chrono-harness/filemap.project.json"
        nested = ".chrono-harness/other/filemap.ignored.json"
        old = Tree([row(source), row(nested)], "page.html", source, nested)
        new = Tree([row(source), row(nested)], "page.html", source, nested)
        for tree, target in [(old, "test:tbook"), (new, "test:template-manifest")]:
            tree.data[source] = {"files": [row("page.html", target)]}
        def reply(tree):
            merged = {**tree.json(check.REGISTRY), "files": tree.json(check.REGISTRY)["files"] + tree.json(source)["files"]}
            return subprocess.CompletedProcess([], 0, stdout=json.dumps({
                "filemap": merged, "file_origins": {"page.html": {"path": source, "pointer": "/files/0"}}}))
        selected = {"selected_tests": ["test:tbook", "test:template-manifest"]}
        with patch.object(check.subprocess, "run", side_effect=[
            reply(old), reply(new), subprocess.CompletedProcess([], 0, stdout=json.dumps(selected)),
        ]) as run:
            self.assertEqual(check.selection(old, new, [source]), selected)
        for call, tree in zip(run.call_args_list[:2], [old, new]):
            self.assertEqual(call.args[0], ["chrono-judge-registration", "filemap-view-v1"])
            self.assertEqual(json.loads(call.kwargs["input"]), {
                "path": check.REGISTRY, "documents": {check.REGISTRY: tree.json(check.REGISTRY), source: tree.json(source)}})
        query = json.loads(run.call_args_list[-1].kwargs["input"])
        self.assertEqual({seed["id"] for seed in query["seeds"]}, {source, "page.html"})
        self.assertIn({"from": "file:page.html", "kind": "test-execution", "to": "test:tbook"}, query["base"])
        self.assertIn({"from": "file:page.html", "kind": "test-execution", "to": "test:template-manifest"}, query["candidate"])

    def test_candidate_requires_a_row_for_each_path_and_a_path_for_each_row(self):
        page = "pages/developer/index.html"
        registered = Tree([row(page)], page)
        cases = [
            (Tree([]), Tree([], page), [page]),
            (registered, Tree([], page), [check.REGISTRY]),
            (registered, Tree([row(page)]), [page]),
        ]
        with patch.object(check.subprocess, "run") as run:
            for old, new, changes in cases:
                with self.subTest(changes=changes), self.assertRaisesRegex(ValueError, page):
                    check.selection(old, new, changes)
            run.assert_not_called()

    def test_native_baseline_requires_registration_but_legacy_adoption_accepts_partial_map(self):
        profile = ".chrono-harness/ci/check.json"
        old = Tree([], "old-book.md")
        new = Tree([row(profile), row("old-book.md")], profile, "old-book.md")
        with patch.object(check.subprocess, "run") as run:
            run.return_value.stdout = '{"selected_tests":["test:tbook"]}'
            check.selection(old, new, [profile, check.REGISTRY])
            self.assertEqual(run.call_count, 1)
            old.files.add(profile)
            old.data[check.REGISTRY]["files"].append(row(profile))
            check.selection(old, new, [check.REGISTRY])
            workflow = ".github/workflows/file-checks.yml"
            old.files.add(workflow)
            old.data[check.REGISTRY]["files"].append(row(workflow))
            with self.assertRaisesRegex(ValueError, "old-book.md"):
                check.selection(old, new, [check.REGISTRY])
            self.assertEqual(run.call_count, 2)

    def test_unknown_edges_are_rejected(self):
        with self.assertRaisesRegex(ValueError, "unknown.py"):
            check.registry(Tree([row("unknown.py", "test:missing")], "unknown.py"), required=True)

    def test_working_inventory_includes_git_symlinks_to_directories(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            (root / "skills").mkdir()
            (root / "alias").symlink_to("skills", target_is_directory=True)
            with patch.object(testing.subprocess, "check_output", return_value=b"alias\0deleted\0"):
                self.assertEqual(testing.WorkingTree(root).files, {"alias"})


class AcceptanceTests(unittest.TestCase):
    def test_wrong_installed_version_stops_before_release_lookup(self):
        with patch.object(accept, "file_at", return_value=b'[template]\nrepo="test/books"\nversion="1.0.0"'):
            with self.assertRaisesRegex(ValueError, "has template 1.0.0"):
                accept.verify_release("test/consumer", "a"*40, "v2.0.0")

    def test_covering_pages_requires_ancestry_and_preserves_landed_paths(self):
        landed, deployed = "a" * 40, "b" * 40
        with patch.object(accept.subprocess, "run") as run, patch.object(accept.subprocess, "check_output") as diff:
            run.return_value.returncode = 1
            with self.assertRaisesRegex(ValueError, "descendant"):
                accept.verify_covering_tree(landed, deployed)
            diff.assert_not_called()
            run.return_value.returncode = 0
            diff.side_effect = [b"old\0new\0", b"chapter\0", b"old\0new\0", b"old\0"]
            accept.verify_covering_tree(landed, deployed)
            with self.assertRaisesRegex(ValueError, "old"):
                accept.verify_covering_tree(landed, deployed)
            self.assertEqual(run.call_args.args[0], ["git", "merge-base", "--is-ancestor", landed, deployed])
            self.assertEqual(diff.call_args_list[0].args[0][-3:], [landed + "^1", landed, "--"])
            self.assertEqual(diff.call_args_list[1].args[0][-3:], [landed, deployed, "--"])
