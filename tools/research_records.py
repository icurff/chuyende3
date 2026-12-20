"""Validate declared evidence structure; this does not authenticate human testimony."""
import json
import re
from datetime import datetime
from pathlib import Path
from urllib.parse import urlsplit

STATUSES = {"NOT_RUN", "PASS", "FAIL", "BLOCKED", "PARTIAL"}
EVENTS = {"PLANNING", "SPRINT PLANNING", "DAILY", "DAILY SCRUM", "REVIEW",
          "RETRO", "RETROSPECTIVE", "COORDINATION"}


def text(value):
    return isinstance(value, str) and value.strip() not in {"", "...", "…", "TBD"}


def timestamp(value):
    try:
        parsed = datetime.fromisoformat(value.replace("Z", "+00:00"))
        return parsed.utcoffset() is not None
    except (ValueError, AttributeError, TypeError):
        return False


def sha(value):
    return isinstance(value, str) and re.fullmatch(r"[a-fA-F0-9]{40}", value) is not None


def environment_origin(value):
    if not text(value):
        return False
    try:
        target = urlsplit(value)
        _ = target.port
        return bool(target.hostname) and (
            target.scheme == "https" or (
                target.scheme == "http" and target.hostname in {"localhost", "127.0.0.1", "::1"}
            )
        ) and not (target.username or target.password or target.query or target.fragment) and target.path in {"", "/"}
    except ValueError:
        return False


def local_file(root, value):
    if not text(value) or Path(value).is_absolute() or "://" in value:
        return None
    try:
        root = root.resolve()
        path = (root / value).resolve()
        if not path.is_relative_to(root) or not path.is_file():
            return None
        return path
    except (OSError, ValueError):
        return None


def source(root, value, expected, errors, label):
    path = local_file(root, value)
    if path is None:
        errors.append(label + ": missing or unsafe local evidence manifest")
        return None
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, ValueError, UnicodeError):
        errors.append(label + ": invalid JSON evidence manifest")
        return None
    if not isinstance(data, dict):
        errors.append(label + ": evidence manifest must be an object")
        return None
    valid = (
        data.get("source_type") == expected
        and data.get("actual_execution") == "HUMAN_REPORTED"
        and timestamp(data.get("recorded_at"))
        and text(data.get("reviewer"))
        and data.get("reviewer", "").strip().lower() not in {"agent", "ai", "codex", "chatgpt"}
    )
    notes = local_file(root, data.get("notes_path"))
    try:
        has_notes = notes is not None and notes != path and bool(notes.read_bytes().strip())
    except OSError:
        has_notes = False
    if not valid or not has_notes:
        errors.append(label + ": human-reported type, timestamp, reviewer and redacted notes required")
        return None
    if expected in {"HUMAN_UAT", "HUMAN_MEETING"}:
        participants = data.get("participant_codes")
        if (not isinstance(participants, list) or not participants
                or not all(text(p) and not p.upper().startswith("SIM") for p in participants)
                or len(set(participants)) != len(participants)
                or data.get("consent_confirmed") is not True):
            errors.append(label + ": consenting participant codes required; SIM is not actual evidence")
            return None
    return data


def validate_records(root, criteria, scenarios, results, meetings):
    errors = []
    scenario_ids = {row["id"] for row in scenarios}
    ac_ids = {row["ac_id"] for row in criteria}
    scenario_by_id = {row["id"]: row for row in scenarios}
    actual_by_scenario = {}
    seen_results = set()
    for row in results:
        label = "UAT " + str(row.get("session_id", "?")) + "/" + str(row.get("scenario_id", "?"))
        state = row.get("status")
        scenario_id = row.get("scenario_id")
        if state not in STATUSES or scenario_id not in scenario_ids or not text(row.get("actual")):
            errors.append(label + ": valid scenario, status and actual/reason required")
            continue
        actual_by_scenario.setdefault(scenario_id, []).append(row)
        if state == "NOT_RUN" or (state == "BLOCKED" and not row.get("participant_code")):
            if row.get("reviewer") or row.get("participant_code"):
                errors.append(label + ": unexecuted readiness row cannot claim a participant/reviewer")
            continue
        key = (row.get("session_id"), row.get("participant_code"), scenario_id, row.get("date_time"))
        if key in seen_results:
            errors.append(label + ": duplicate actual result; preserve attempts with distinct timestamps")
        seen_results.add(key)
        if (not text(row.get("participant_code"))
                or row["participant_code"].upper().startswith("SIM")
                or row.get("role") not in {"patient", "reception", "doctor", "admin"}
                or not timestamp(row.get("date_time")) or not sha(row.get("sha"))
                or not environment_origin(row.get("url"))
                or not text(row.get("assistance")) or not text(row.get("reviewer"))):
            errors.append(label + ": actual participant, role, timestamp, SHA, URL, assistance and reviewer required")
        linked = [v.strip() for v in str(row.get("ac_ids", "")).split(";") if v.strip()]
        if not linked or not set(linked) <= ac_ids:
            errors.append(label + ": unknown or missing AC reference")
        stories = {"US-W" + number for number in re.findall(r"\d{2}", scenario_by_id[scenario_id].get("stories", ""))}
        if not stories or any(value.split("-AC")[0] not in stories for value in linked):
            errors.append(label + ": AC reference must belong to the scenario stories")
        if state == "FAIL" and not text(row.get("defect")):
            errors.append(label + ": failed task needs a defect reference")
        data = source(root, row.get("evidence"), "HUMAN_UAT", errors, label)
        if data:
            roles = data.get("participant_roles")
            if (data.get("session_id") != row.get("session_id")
                    or row.get("participant_code") not in data["participant_codes"]
                    or not isinstance(roles, dict)
                    or roles.get(row.get("participant_code")) != row.get("role")
                    or data.get("source_sha") != row.get("sha")
                    or data.get("url") != row.get("url")
                    or data.get("reviewer") != row.get("reviewer")):
                errors.append(label + ": result does not match its session manifest")
    for row in scenarios:
        state = row.get("status")
        actuals = actual_by_scenario.get(row["id"], [])
        executed = [r for r in actuals if r.get("status") not in {"NOT_RUN", "BLOCKED"}]
        if state not in STATUSES:
            errors.append(row["id"] + ": invalid scenario status")
        elif state == "NOT_RUN" and executed:
            errors.append(row["id"] + ": scenario says NOT_RUN but actual attempts exist")
        elif state == "PASS":
            roles = {r.get("role") for r in executed}
            required = {p.strip() for p in row.get("role", "").split("+")} & {"patient", "reception", "doctor", "admin"}
            if (not executed or any(r.get("status") != "PASS" for r in actuals)
                    or not required <= roles
                    or len({(r.get("url"), r.get("sha")) for r in executed}) != 1):
                errors.append(row["id"] + ": PASS requires passing attempts for the declared roles on one environment/build")
        elif state in {"FAIL", "PARTIAL", "BLOCKED"} and not actuals:
            errors.append(row["id"] + ": non-NOT_RUN status needs an actual/readiness record")
        elif state == "FAIL" and not any(r.get("status") == "FAIL" for r in actuals):
            errors.append(row["id"] + ": FAIL needs a failed attempt")
        elif state == "PARTIAL" and not executed:
            errors.append(row["id"] + ": PARTIAL needs at least one executed attempt")
        elif state == "BLOCKED" and not any(r.get("status") == "BLOCKED" for r in actuals):
            errors.append(row["id"] + ": BLOCKED needs a blocked record")
    seen_meetings = set()
    for row in meetings:
        label = "Meeting " + str(row.get("ma_phien", "?"))
        if row.get("ma_phien") in seen_meetings:
            errors.append(label + ": duplicate meeting ID")
        seen_meetings.add(row.get("ma_phien"))
        if (not text(row.get("ma_phien")) or row["ma_phien"].upper().startswith("SIM")
                or row.get("loai_su_kien", "").upper() not in EVENTS
                or not timestamp(row.get("ngay_gio_thuc_te"))
                or not all(text(row.get(k)) for k in
                           ["sprint_goal", "ma_nguoi_tham_gia", "quyet_dinh", "action",
                            "nguoi_nhan_da_xac_nhan", "nguoi_kiem_tra"])):
            errors.append(label + ": real event/time, participants, decision, action, owner and reviewer required")
        data = source(root, row.get("bang_chung"), "HUMAN_MEETING", errors, label)
        if data:
            codes = {v.strip() for v in str(row.get("ma_nguoi_tham_gia", "")).split(";") if v.strip()}
            if (data.get("session_id") != row.get("ma_phien")
                    or set(data["participant_codes"]) != codes
                    or data.get("reviewer") != row.get("nguoi_kiem_tra")
                    or data.get("event_type") != row.get("loai_su_kien", "").upper()):
                errors.append(label + ": meeting does not match its declared source")
    for row in criteria:
        status = row.get("status")
        label = row["ac_id"]
        if status == "NOT_SIGNED_OFF":
            if row.get("reviewer") or row.get("decision") or row.get("decision_evidence"):
                errors.append(label + ": unsigned criterion cannot contain an acceptance signature")
            continue
        decisions = {"SIGNED_OFF": "ACCEPT", "REJECTED": "REJECT", "DEFERRED": "DEFER"}
        if (status not in decisions or not text(row.get("reviewer"))
                or row.get("decision") != decisions.get(status) or not sha(row.get("source_sha"))):
            errors.append(label + ": valid acceptance status, reviewer, decision and exact SHA required")
        data = source(root, row.get("decision_evidence"), "HUMAN_ACCEPTANCE", errors, label)
        linked_ids = data.get("ac_ids") if data else None
        if data and (
                not isinstance(linked_ids, list)
                or not all(text(value) and value in ac_ids for value in linked_ids)
                or row["ac_id"] not in linked_ids
                or data.get("reviewer") != row.get("reviewer")
                or data.get("decision") != row.get("decision")
                or data.get("source_sha") != row.get("source_sha")):
            errors.append(label + ": acceptance does not match the reviewer/source")
    return errors
