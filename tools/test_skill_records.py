"""Regression cases for provenance inventory validation."""
import copy
import hashlib
import tempfile
import unittest
from pathlib import Path
from skill_records import validate_skill_records

class SkillRecordsTest(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        (self.root / "SKILL.md").write_text("---\nname: example\n---\n", encoding="utf-8")
        (self.root / "output.md").write_text("Evidence", encoding="utf-8")
        self.record = {
            "name": "example", "status": "APPLIED_REPORTED",
            "verification_basis": "Artifact names skill", "claim_scope": "Artifact report only",
            "executor": "agent", "license": "MIT", "origin": "upstream",
            "path": "SKILL.md", "source_repository": "https://github.com/example/skills",
            "local_sha256": hashlib.sha256((self.root / "SKILL.md").read_bytes()).hexdigest(),
            "outputs": ["output.md"], "evidence": ["output.md"]
        }
    def check(self, record=None):
        return validate_skill_records(self.root, [record or self.record])
    def test_reported_and_review_only_are_valid_but_distinct(self):
        self.assertEqual(self.check(), [])
        self.record["status"] = "REVIEW_ONLY"
        self.assertEqual(self.check(), [])
    def test_missing_output_is_rejected(self):
        self.record["outputs"] = ["missing.md"]
        self.assertTrue(self.check())
    def test_checksum_change_is_rejected(self):
        (self.root / "SKILL.md").write_text("---\nname: example\n---\nchanged", encoding="utf-8")
        self.assertTrue(self.check())
    def test_evidence_cannot_escape_repository(self):
        self.record["evidence"] = ["../outside.md"]
        self.assertTrue(any("outside repository" in e for e in self.check()))
    def test_installed_is_not_an_execution_status(self):
        self.record["status"] = "INSTALLED"
        self.assertTrue(self.check())
    def test_platform_skill_does_not_require_redistributed_file(self):
        self.record.update(origin="platform", path=None, source_provider="Host runtime", platform_skill_path="host/SKILL.md")
        self.assertEqual(self.check(), [])
        self.record.pop("source_provider")
        self.assertTrue(self.check())
    def test_duplicate_names_are_rejected(self):
        self.assertTrue(validate_skill_records(self.root, [self.record, copy.deepcopy(self.record)]))

    def test_namespaced_skill_keeps_exact_upstream_name(self):
        (self.root / "SKILL.md").write_text("---\nname: stitch::example\n---\n", encoding="utf-8")
        self.record["skill_name"] = "stitch::example"
        self.record["local_sha256"] = hashlib.sha256((self.root / "SKILL.md").read_bytes()).hexdigest()
        self.assertEqual(self.check(), [])

    def test_declared_lf_checksum_is_portable_across_windows_and_ci(self):
        self.record["checksum_normalization"] = "LF"
        expected = (self.root / "SKILL.md").read_bytes()
        self.record["local_sha256"] = hashlib.sha256(expected).hexdigest()
        (self.root / "SKILL.md").write_bytes(expected.replace(b"\n", b"\r\n"))
        self.assertEqual(self.check(), [])
