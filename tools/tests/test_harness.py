"""Behaviour at the native FILEMAP and release evidence boundaries."""
import json
import os
import subprocess
import tempfile
import unittest
from pathlib import Path
from textwrap import dedent
from unittest.mock import patch

from ci import harness_accept as accept, harness_check as check


class Tree:
    def __init__(self, rows, *files):
        self.data = {check.REGISTRY: {"schema_version": 2, "files": rows},
                     "template-manifest.json": {"files": {}}}
        self.files = {*self.data, *files}

    def json(self, path):
        return self.data[path]

    def read(self, path):
        return '[template]\nname="books"\nversion="1.0.0"\n[managed]\npaths=["tools/"]'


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
        old = Tree([row("old"), row("shared")])
        new = Tree([row("shared", "test:template-manifest")])
        with patch.object(check.subprocess, "run") as run:
            run.return_value.stdout = '{"selected_tests":["test:tbook","test:template-manifest"]}'
            result = check.selection(old, new, [check.REGISTRY, "old", "books/new/ch.md"], source_host=False)
        self.assertEqual(run.call_args.args[0], ["chrono-judge-filemap", "closure-v1"])
        query = json.loads(run.call_args.kwargs["input"])
        self.assertEqual({s["id"] for s in query["seeds"]}, {check.REGISTRY, "old", "shared", "books/new/ch.md"})
        self.assertIn({"from":"file:old","kind":"test-execution","to":"test:tbook"}, query["base"])
        self.assertIn({"from":"file:books/new/ch.md","kind":"test-execution","to":"test:tbook"}, query["candidate"])
        self.assertEqual(len(result["selected_tests"]), 2)

    def test_unknown_edges_and_new_unregistered_managed_files_are_rejected(self):
        with self.assertRaisesRegex(ValueError, "unknown.py"):
            check.registry(Tree([row("unknown.py", "test:missing")]), required=True)
        with self.assertRaisesRegex(ValueError, "tools/new.py"):
            check.selection(Tree([]), Tree([], "tools/new.py"), ["tools/new.py"], source_host=True)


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
