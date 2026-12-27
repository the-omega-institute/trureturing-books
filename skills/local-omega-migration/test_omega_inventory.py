#!/usr/bin/env python3
"""Tests of the tier rules and the report of omega_inventory.py.

Usage (from the repository root):
    python3 skills/local-omega-migration/test_omega_inventory.py

Rows, signatures and module sources are written out here. No test starts a process, opens a connection
or reads a trureturing checkout: ``git rev-parse`` is replaced at the call and its arguments are checked.
"""
from __future__ import annotations

import contextlib
import io
import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parent))

import omega_inventory as inventory  # noqa: E402

COMMIT = "0123456789abcdef0123456789abcdef01234567"

# Signatures as the script reads them: the header up to ':=', whitespace collapsed.
CONVERGENTS_LENGTH = "theorem convergents_length_log (x : ℚ) : (convergents x).length ≤ 2 * Nat.log 2 x.den + 1"
INVOLUTION_GAP = (
    "theorem heap_discrepancy_involution_gap [Fintype G] (p : G ≃ H) : Nat.dist (nonidentityInvolutionCount G) "
    "(@nonidentityInvolutionCount H _ (Fintype.ofEquiv G p)) * Fintype.card G ^ 2 ≤ 2 * heapDiscrepancyCount p")
KAPPA_LE_ONE = "theorem kappa_le_one (C : TernaryComparison M) (x y : M) : C.kappa x y ≤ 1"

# The cited statement has no real number in it; its neighbour does.
REAL_ELSEWHERE = """import Mathlib.Logic.Equiv.Fin.Basic

namespace D5.S1.Demo.Mixed

theorem gram_nonneg (c : ℝ) : 0 ≤ c * c := mul_self_nonneg c

theorem kappa_le_one (C : TernaryComparison M) (x y : M) : C.kappa x y ≤ 1 := by
  exact C.bound x y
"""
EXACT_SOURCE = """namespace D5.S1.Demo.Exact

theorem convergents_length_log (x : ℚ) :
    (convergents x).length ≤ 2 * Nat.log 2 x.den + 1 := by
  exact bound x
"""


def frozen(kind: str = "theorem", **fields) -> dict:
    return {"kind": kind, **fields}


def name_key(name: str) -> str:
    key = "n0"
    for part in name.split("."):
        key = f"ns({key},{len(part.encode())}:{part})"
    return key


class NoProcess(unittest.TestCase):
    """Any process that a test does not replace itself is a failure."""

    def setUp(self):
        guard = mock.patch.object(subprocess, "Popen", side_effect=AssertionError("a test started a process"))
        guard.start()
        self.addCleanup(guard.stop)


class TierTests(NoProcess):
    row = frozen(libraries=["Init", "Mathlib"], axioms=["propext"])

    def test_real_or_complex_signature_is_analytic(self):
        for sig in ("theorem sq_nonneg' (x : ℝ) : 0 ≤ x ^ 2",
                    "theorem root_pos : 0 < Real.sqrt 2",
                    "theorem norm_one (z : ℂ) : z = z",
                    # A finite structure in the same signature does not outweigh the real numbers.
                    "theorem gram (A : Matrix (Fin 2) (Fin 2) ℝ) : A = A"):
            with self.subTest(sig=sig):
                self.assertEqual(inventory.tier(self.row, sig), "D-analytic")

    def test_natural_number_log_and_dist_are_not_analytic(self):
        self.assertEqual(inventory.tier(self.row, CONVERGENTS_LENGTH), "C-exact")
        self.assertEqual(inventory.tier(self.row, INVOLUTION_GAP), "B-structural")

    def test_other_log_and_dist_stay_analytic(self):
        for sig in ("theorem log_two_pos : 0 < Real.log 2",
                    "theorem log_two_pos : 0 < log 2",
                    "theorem dist_self' (x : X) : dist x x = 0",
                    # The natural-number function in the same signature does not excuse the other one.
                    "theorem compare (n : Nat) : Nat.log 2 n ≤ log n"):
            with self.subTest(sig=sig):
                self.assertEqual(inventory.tier(self.row, sig), "D-analytic")

    def test_missing_signature_has_its_own_tier(self):
        level = inventory.tier(self.row, "")
        self.assertEqual(level, "U-no-signature")
        self.assertNotIn(level, inventory.OPEN_TIERS)

    def test_missing_axioms_never_count_as_axiom_free(self):
        libraries = ["OmegaInit", "OmegaMath"]
        self.assertEqual(inventory.tier(frozen(libraries=libraries, axioms=[]), KAPPA_LE_ONE), "A-omega")
        self.assertEqual(inventory.tier(frozen(libraries=libraries), KAPPA_LE_ONE), "C-exact")
        self.assertEqual(inventory.tier(frozen(), CONVERGENTS_LENGTH), "C-exact")
        # A strict measurement still qualifies a row without the official field, which stays on the list.
        strict = frozen(strict_omega={"libraries": ["OmegaMath"], "axioms": []})
        self.assertEqual(inventory.tier(strict, KAPPA_LE_ONE), "A-omega")
        self.assertTrue(inventory.lacks_official_axioms(strict))

    def test_an_empty_axiom_list_is_a_measurement(self):
        self.assertTrue(inventory.lacks_official_axioms(frozen()))
        self.assertFalse(inventory.lacks_official_axioms(frozen(axioms=[])))
        self.assertFalse(inventory.lacks_official_axioms(None))


class SeeDefinitionsTests(NoProcess):
    row = TierTests.row

    def test_real_numbers_elsewhere_in_the_module_keep_the_tier_and_add_the_hint(self):
        for sig, expected in ((KAPPA_LE_ONE, "C-exact"), (INVOLUTION_GAP, "B-structural")):
            with self.subTest(sig=sig):
                level = inventory.tier(self.row, sig)
                self.assertEqual(level, expected)
                self.assertTrue(inventory.see_definitions(level, REAL_ELSEWHERE))
                self.assertFalse(inventory.see_definitions(level, EXACT_SOURCE))

    def test_an_analytic_import_is_enough_for_the_hint(self):
        self.assertTrue(inventory.see_definitions("C-exact", "import Mathlib.Analysis.Matrix.Order\n"))

    def test_missing_signature_always_needs_a_reading(self):
        self.assertTrue(inventory.see_definitions("U-no-signature", EXACT_SOURCE))

    def test_settled_tiers_do_not_get_the_hint(self):
        for level in ("A-omega", "D-analytic", "N-definition", "X-bridge", "unresolved"):
            with self.subTest(level=level):
                self.assertFalse(inventory.see_definitions(level, REAL_ELSEWHERE))


class FakeLedger:
    """Frozen state and Lean source of two modules, held in memory."""

    sources = {"D5/S1/Demo/Mixed": REAL_ELSEWHERE, "D5/S1/Demo/Exact": EXACT_SOURCE}
    rows = {
        "D5/S1/Demo/Mixed": [("kappa_le_one", {}), ("gram_nonneg", {"axioms": ["propext"]})],
        # The source spells out no declaration named instBound, so it has no signature.
        "D5/S1/Demo/Exact": [("convergents_length_log", {"axioms": []}), ("instBound", {"axioms": []})],
    }

    def state(self, commit: str, module: str) -> dict | None:
        assert commit == COMMIT
        if module not in self.rows:
            return None
        return {"statement_id": "sha256:0", "declarations": [
            {"declaration_name_key": name_key(f"{module.replace('/', '.')}.{name}"), "kind": "theorem", **fields}
            for name, fields in self.rows[module]]}

    def read(self, commit: str, path: str) -> bytes | None:
        assert commit == COMMIT
        text = self.sources.get(path.removesuffix(".lean"))
        return text.encode() if text else None


class ReportTests(NoProcess):
    """The whole command over an in-memory book and ledger."""

    def setUp(self):
        super().setUp()
        cited = {f"D5/S1/Demo/{name}": [{"file": f"books/demo/zh/{file}", "line": line, "env": "theorem", "id": ""}]
                 for name, file, line in (("Mixed.kappa_le_one", "ch01.md", 12), ("Mixed.gram_nonneg", "ch02.md", 3),
                                          ("Exact.convergents_length_log", "ch03.md", 7),
                                          ("Exact.instBound", "ch04.md", 9))}
        cited["D5/S1/Demo/Mixed.kappa_le_one"].append(
            {"file": "books/demo/zh/ch05.md", "line": 40, "env": "link", "id": ""})
        temporary = tempfile.TemporaryDirectory()
        self.addCleanup(temporary.cleanup)
        out = Path(temporary.name)
        checkout = str(out / "no-checkout")
        git = mock.Mock(return_value=subprocess.CompletedProcess([], 0, stdout=COMMIT + "\n", stderr=""))
        site = SimpleNamespace(trureturing_repo="owner/name")
        argv = ["omega_inventory.py", "--book", "demo", "--ref", "some/ref",
                "--json", str(out / "inventory.json"), "--md", str(out / "inventory.md")]
        self.stdout = io.StringIO()
        with (mock.patch.object(inventory.subprocess, "run", git),
              mock.patch.object(inventory.config, "load_site", return_value=site),
              mock.patch.object(inventory.config, "load_books", return_value=[SimpleNamespace(slug="demo")]),
              mock.patch.object(inventory.lean, "Ledger", return_value=FakeLedger()),
              mock.patch.object(inventory, "citations", return_value=cited),
              mock.patch.dict(inventory.os.environ, {"TRURETURING_DIR": checkout}),
              mock.patch.object(sys, "argv", argv), contextlib.redirect_stdout(self.stdout)):
            self.assertEqual(inventory.main(), 0)
        git.assert_called_once_with(["git", "-C", checkout, "rev-parse", "some/ref"],
                                    capture_output=True, text=True, check=True)
        report = json.loads((out / "inventory.json").read_text(encoding="utf-8"))
        self.assertEqual(report["trureturing_commit"], COMMIT)
        self.rows = {row["gid"].rpartition(".")[2]: row for row in report["books"]["demo"]}
        self.md = (out / "inventory.md").read_text(encoding="utf-8")

    def section(self, title: str) -> str:
        head, found, rest = self.md.partition(f"### {title}\n")
        self.assertTrue(found, f"no section {title}")
        return rest.partition("\n#")[0]

    def test_rows_carry_tier_and_hint(self):
        self.assertEqual({name: (row["tier"], row["see_definitions"]) for name, row in self.rows.items()}, {
            "kappa_le_one": ("C-exact", True),
            "gram_nonneg": ("D-analytic", False),
            "convergents_length_log": ("C-exact", False),
            "instBound": ("U-no-signature", True),
        })
        self.assertEqual(self.rows["kappa_le_one"]["signature"], KAPPA_LE_ONE)
        self.assertEqual(self.rows["convergents_length_log"]["signature"], CONVERGENTS_LENGTH)
        self.assertEqual(self.rows["instBound"]["signature"], "")

    def test_only_the_settled_candidate_is_counted(self):
        self.assertIn("待迁候选 1 条，另有须看定义 2 条", self.md)
        candidates = self.section("C-exact")
        self.assertIn("convergents_length_log", candidates)
        self.assertNotIn("kappa_le_one", candidates)
        see = self.section("须看定义")
        self.assertIn("- `D5/S1/Demo/Mixed.kappa_le_one` — `C-exact`，", see)
        self.assertIn("- `D5/S1/Demo/Exact.instBound` — `U-no-signature`，", see)
        self.assertNotIn("gram_nonneg", see)

    def test_rows_without_official_axioms_are_listed_with_every_place(self):
        listed = [line for line in self.section("冻结行没有官方端 axioms 字段").splitlines() if line.startswith("- ")]
        self.assertEqual(listed, ["- `D5/S1/Demo/Mixed.kappa_le_one` — zh/ch01.md:12、zh/ch05.md:40"])
        self.assertEqual([name for name, row in self.rows.items() if row["lacks_official_axioms"]], ["kappa_le_one"])
        self.assertIn("no official axioms 1", self.stdout.getvalue())


if __name__ == "__main__":
    unittest.main()
