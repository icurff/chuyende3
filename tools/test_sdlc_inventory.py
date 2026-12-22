"""Regression checks for SDLC inventory scope and local links."""
import csv
import tempfile
import unittest
from pathlib import Path
from audit_sdlc_repository import inspect_repository, local_links

class SDLCInventoryTest(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        files = {
            "README.md": "[UAT](docs/uat/UAT-RESULTS.md)\n",
            "docs/uat/UAT-RESULTS.md": "Prepared report; NOT_RUN\n",
            "docs/uat/RESULTS.csv": "session,status\n",
            "docs/agile/MEETING-LOG.csv": "session,type\n",
            "docs/product-requirements/AC-SIGNOFF.csv": "ac_id,status\nA,NOT_SIGNED_OFF\n",
            "docs/showcase/MEMBER-CONTRIBUTIONS.csv": "member_slot,review_status\nTV01,CHUA_XAC_NHAN\n",
            "docs/research-discovery/validation/2026-12-02/evidence-register.csv": "id,source\n",
        }
        for name, text in files.items():
            path = self.root / name
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(text, encoding="utf-8")
        path = self.root / "docs/course/SYLLABUS-CHECKLIST.csv"
        path.parent.mkdir(parents=True)
        with path.open("w", encoding="utf-8", newline="") as f:
            w = csv.writer(f)
            w.writerow(["id", "week", "deliverable", "artifact", "status_and_remaining"])
            w.writerow(["W5-03", "5", "UAT Results", "docs/uat/UAT-RESULTS.md", "NOT_RUN"])
    def test_prepared_artifact_does_not_create_uat_evidence(self):
        report = inspect_repository(self.root)
        self.assertEqual(report["nonemptyArtifacts"], 1)
        self.assertEqual(report["registers"]["uat"]["rows"], 0)
        self.assertEqual(report["registers"]["ac"]["status_counts"], {"NOT_SIGNED_OFF": 1})
        self.assertEqual(report["errors"], [])
    def test_empty_primary_artifact_is_missing(self):
        (self.root / "docs/uat/UAT-RESULTS.md").write_text("", encoding="utf-8")
        self.assertTrue(any("Missing/empty artifact" in e for e in inspect_repository(self.root)["errors"]))
    def test_fenced_examples_and_external_links_are_not_local_targets(self):
        fence = chr(96) * 3
        text = fence + "\n[example](missing.md)\n" + fence + "\n[external](https://example.com)\n[real](a%20b.md#part)"
        self.assertEqual(list(local_links(text)), ["a b.md"])
    def test_paths_outside_repo_are_rejected(self):
        (self.root / "README.md").write_text("[outside](../outside.md)", encoding="utf-8")
        self.assertTrue(any("Broken local link" in e for e in inspect_repository(self.root)["errors"]))
    def test_encoded_local_path_is_resolved(self):
        (self.root / "docs/a b.md").write_text("Content", encoding="utf-8")
        (self.root / "README.md").write_text("[doc](docs/a%20b.md?raw=1#part)", encoding="utf-8")
        self.assertEqual(inspect_repository(self.root)["errors"], [])
