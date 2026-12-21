"""Validate a skill evidence inventory; this does not prove historical execution."""
from pathlib import Path
import hashlib
import re

STATUSES = {"APPLIED_REPORTED", "APPLIED_OBSERVED", "REVIEW_ONLY", "REQUESTED_UNCONFIRMED"}

def validate_skill_records(root, records):
    root = Path(root).resolve()
    errors = []
    names = set()
    def local(value, label):
        if not isinstance(value, str) or not value:
            errors.append(label + ": missing path")
            return None
        path = (root / value).resolve()
        if not path.is_relative_to(root):
            errors.append(label + ": path outside repository")
            return None
        if not path.is_file():
            errors.append(label + ": file missing: " + value)
            return None
        return path
    if not isinstance(records, list) or not records:
        return ["Skill manifest must be a nonempty list"]
    for item in records:
        name = item.get("name")
        if not isinstance(name, str) or not name or name in names:
            errors.append("Missing or duplicate skill name")
        names.add(name)
        if item.get("status") not in STATUSES:
            errors.append(str(name) + ": unsupported evidence status")
        for key in ["verification_basis", "claim_scope", "executor", "license"]:
            if not item.get(key):
                errors.append(str(name) + ": missing " + key)
        for key in ["outputs", "evidence"]:
            values = item.get(key)
            if not isinstance(values, list) or not values:
                errors.append(str(name) + ": missing " + key)
            else:
                for value in values:
                    local(value, str(name) + " " + key)
        if item.get("origin") == "platform":
            if item.get("path") is not None or not item.get("source_provider") or not item.get("platform_skill_path"):
                errors.append(str(name) + ": platform source/path declaration incomplete")
        else:
            file = local(item.get("path"), str(name) + " skill")
            source = item.get("source_repository", "")
            if not isinstance(source, str) or not source.startswith("https://github.com/"):
                errors.append(str(name) + ": missing upstream source")
            if file:
                raw = file.read_bytes()
                if item.get("checksum_normalization") == "LF":
                    raw = raw.replace(b"\r\n", b"\n")
                digest = hashlib.sha256(raw).hexdigest()
                if digest != item.get("local_sha256"):
                    errors.append(str(name) + ": local skill checksum differs")
                text = file.read_text(encoding="utf-8")
                if not re.search(r"(?m)^name:\s*[\"']?" + re.escape(str(item.get("skill_name", name))) + r"[\"']?\s*$", text):
                    errors.append(str(name) + ": SKILL.md name differs")
    return errors
