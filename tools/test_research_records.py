"""Synthetic temporary fixtures only; never writes participant records to docs."""
import copy
import json
import tempfile
import unittest
from pathlib import Path

from research_records import validate_records

SHA = "a" * 40
TIME = "2020-01-01T09:00:00+07:00"


class EvidenceValidationTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        (self.root / "notes.md").write_text("SYNTHETIC TEST FIXTURE; no real participant.", encoding="utf-8")
        self.ac = [{"ac_id": "US-W01-AC1", "status": "NOT_SIGNED_OFF", "reviewer": "", "decision": ""}]
        self.scenarios = [{"id": "UAT-01", "role": "patient", "stories": "US-W01", "status": "PASS"}]
        self.manifest = {
            "source_type": "HUMAN_UAT", "actual_execution": "HUMAN_REPORTED",
            "session_id": "TEST-SESSION", "participant_codes": ["TEST-P1"],
            "participant_roles": {"TEST-P1": "patient"}, "consent_confirmed": True,
            "recorded_at": TIME, "reviewer": "TEST-REVIEWER", "notes_path": "notes.md",
            "source_sha": SHA, "url": "https://example.invalid",
        }
        self.result = {
            "session_id": "TEST-SESSION", "participant_code": "TEST-P1", "role": "patient",
            "date_time": TIME, "url": "https://example.invalid", "sha": SHA,
            "scenario_id": "UAT-01", "ac_ids": "US-W01-AC1",
            "actual": "Synthetic structural test only", "assistance": "none",
            "status": "PASS", "evidence": "session.json", "defect": "", "retest": "",
            "reviewer": "TEST-REVIEWER",
        }
        self.save()

    def save(self, name="session.json", value=None):
        (self.root / name).write_text(json.dumps(self.manifest if value is None else value), encoding="utf-8")

    def check(self, results=None, meetings=None, criteria=None, scenarios=None):
        return validate_records(
            self.root, self.ac if criteria is None else criteria,
            self.scenarios if scenarios is None else scenarios,
            [self.result] if results is None else results, meetings or [])

    def test_empty_current_registers_remain_valid(self):
        self.scenarios[0]["status"] = "NOT_RUN"
        self.assertEqual(self.check(results=[]), [])

    def test_structurally_complete_declared_uat_is_accepted(self):
        self.assertEqual(self.check(), [])

    def test_ai_simulation_cannot_be_used_as_human_source(self):
        self.manifest["source_type"] = "AI_SIMULATION"
        self.save()
        self.assertTrue(self.check())

    def test_consent_is_required(self):
        self.manifest["consent_confirmed"] = False
        self.save()
        self.assertTrue(self.check())

    def test_source_version_must_match_result(self):
        self.manifest["source_sha"] = "b" * 40
        self.save()
        self.assertTrue(self.check())

    def test_absolute_manifest_path_is_rejected(self):
        self.result["evidence"] = str(self.root / "session.json")
        self.assertTrue(self.check())

    def test_pass_without_any_actual_result_is_rejected(self):
        self.assertTrue(self.check(results=[]))

    def test_all_declared_roles_are_required_for_scenario_pass(self):
        self.scenarios[0]["role"] = "patient + reception"
        self.assertTrue(self.check())

    def test_not_run_scenario_cannot_hide_completed_attempts(self):
        self.scenarios[0]["status"] = "NOT_RUN"
        self.assertTrue(self.check())

    def test_failed_task_needs_defect_reference(self):
        self.result["status"] = "FAIL"
        self.scenarios[0]["status"] = "FAIL"
        self.assertTrue(self.check())

    def test_timestamps_require_timezone(self):
        self.result["date_time"] = "2020-01-01T09:00:00"
        self.assertTrue(self.check())

    def test_readiness_blocker_does_not_invent_participant(self):
        self.scenarios[0]["status"] = "BLOCKED"
        self.result.update(status="BLOCKED", participant_code="", reviewer="", actual="Missing permitted environment")
        self.assertEqual(self.check(), [])

    def test_first_failed_attempt_is_preserved_during_retest(self):
        first = copy.deepcopy(self.result)
        first.update(status="FAIL", defect="TEST-DEFECT", date_time="2020-01-01T08:59:00+07:00")
        self.scenarios[0]["status"] = "PARTIAL"
        self.assertEqual(self.check(results=[first, self.result]), [])
        self.scenarios[0]["status"] = "PASS"
        self.assertTrue(self.check(results=[first, self.result]))

    def meeting(self):
        manifest = dict(self.manifest, source_type="HUMAN_MEETING", event_type="REVIEW")
        self.save("meeting.json", manifest)
        return {"ma_phien": "TEST-SESSION", "loai_su_kien": "REVIEW", "ngay_gio_thuc_te": TIME,
                "sprint_goal": "Fixture goal", "ma_nguoi_tham_gia": "TEST-P1",
                "quyet_dinh": "Fixture decision", "action": "Fixture action",
                "nguoi_nhan_da_xac_nhan": "TEST-P1", "bang_chung": "meeting.json",
                "nguoi_kiem_tra": "TEST-REVIEWER"}

    def test_complete_meeting_manifest_is_accepted_structurally(self):
        self.assertEqual(self.check(meetings=[self.meeting()]), [])

    def test_simulated_meeting_is_rejected(self):
        row = self.meeting()
        self.save("meeting.json", dict(self.manifest, source_type="AI_SIMULATION"))
        self.assertTrue(self.check(meetings=[row]))

    def test_meeting_requires_confirmed_action(self):
        row = self.meeting()
        row["action"] = ""
        self.assertTrue(self.check(meetings=[row]))

    def test_signoff_without_source_is_rejected(self):
        ac = dict(self.ac[0], status="SIGNED_OFF", reviewer="TEST-REVIEWER",
                  decision="ACCEPT", source_sha=SHA)
        self.assertTrue(self.check(criteria=[ac]))

    def test_complete_acceptance_manifest_is_accepted_structurally(self):
        self.save("acceptance.json", dict(self.manifest, source_type="HUMAN_ACCEPTANCE",
                                          ac_ids=["US-W01-AC1"], decision="ACCEPT"))
        ac = dict(self.ac[0], status="SIGNED_OFF", reviewer="TEST-REVIEWER", decision="ACCEPT",
                  source_sha=SHA, decision_evidence="acceptance.json")
        self.assertEqual(self.check(criteria=[ac]), [])

    def test_agent_cannot_be_declared_as_human_reviewer(self):
        self.manifest["reviewer"] = "agent"
        self.result["reviewer"] = "agent"
        self.save()
        self.assertTrue(self.check())

    def test_pending_acceptance_cannot_carry_signature(self):
        self.ac[0]["decision"] = "ACCEPT"
        self.assertTrue(self.check())

    def test_invalid_json_shape_is_reported_without_crash(self):
        self.save(value=[])
        self.assertTrue(self.check())

    def test_duplicate_actual_rows_are_rejected(self):
        self.assertTrue(self.check(results=[self.result, copy.deepcopy(self.result)]))


    def test_partial_cannot_mean_only_unexecuted_preparation(self):
        self.scenarios[0]["status"] = "PARTIAL"
        self.result.update(status="NOT_RUN", participant_code="", reviewer="", actual="Waiting")
        self.assertTrue(self.check())

    def test_blocked_scenario_needs_a_blocked_row(self):
        self.scenarios[0]["status"] = "BLOCKED"
        self.result.update(status="NOT_RUN", participant_code="", reviewer="", actual="Waiting")
        self.assertTrue(self.check())

    def test_acceptance_ids_need_a_list_not_null_or_scalar(self):
        for value in [None, "US-W01-AC1"]:
            with self.subTest(value=value):
                self.save("acceptance.json", dict(self.manifest, source_type="HUMAN_ACCEPTANCE",
                          ac_ids=value, decision="ACCEPT"))
                ac = dict(self.ac[0], status="SIGNED_OFF", reviewer="TEST-REVIEWER",
                          decision="ACCEPT", source_sha=SHA, decision_evidence="acceptance.json")
                self.assertTrue(self.check(criteria=[ac]))


    def test_scenario_story_shorthand_accepts_its_later_story(self):
        self.scenarios[0]["stories"] = "US-W02/01/03"
        self.assertEqual(self.check(), [])

    def test_known_ac_cannot_be_claimed_by_an_unrelated_scenario(self):
        self.ac.append(dict(self.ac[0], ac_id="US-W02-AC1"))
        self.result["ac_ids"] = "US-W02-AC1"
        self.assertTrue(self.check())

    def test_scenario_pass_requires_the_same_target_build_across_roles(self):
        self.scenarios[0]["role"] = "patient + reception"
        second = dict(self.result, participant_code="TEST-P2", role="reception",
                      sha="b" * 40, evidence="second.json")
        self.save("second.json", dict(self.manifest, participant_codes=["TEST-P2"],
                  participant_roles={"TEST-P2": "reception"}, source_sha="b" * 40))
        self.assertTrue(self.check(results=[self.result, second]))

    def test_notes_must_not_be_the_manifest_or_blank(self):
        (self.root / "blank.md").write_text(" \n\t", encoding="utf-8")
        for path in ["session.json", "blank.md"]:
            with self.subTest(path=path):
                self.manifest["notes_path"] = path
                self.save()
                self.assertTrue(self.check())

    def test_environment_urls_do_not_publish_auth_credentials_or_tokens(self):
        for url in ["https://name:secret@example.invalid",
                    "https://example.invalid/?access_token=PRIVATE",
                    "https://example.invalid/#refresh_token=PRIVATE"]:
            with self.subTest(url=url):
                self.result["url"] = url
                self.manifest["url"] = url
                self.save()
                self.assertTrue(self.check())


if __name__ == "__main__":
    unittest.main()
