"""Package the selected main source plus explicitly updated final-delivery artifacts.
Does not include ignored local files, environment credentials or experimental code.
"""
from pathlib import Path, PurePosixPath
from collections import Counter
import csv
import hashlib
import io
import json
import subprocess
import re
import posixpath
import zipfile

ROOT = Path(__file__).resolve().parents[1]
OVERLAYS = [
    "docs/showcase/MEMBER-CONTRIBUTIONS.csv",
    "docs/README.md",
    "docs/agile/README.md",
    "docs/course/README.md",
    "docs/course/CURRENT-STATE.md",
    "docs/course/SYLLABUS-CHECKLIST.csv",
    "docs/course/SYLLABUS-CHECKLIST.md",
    "docs/release/RELEASE-NOTES.md",
    "docs/showcase/README.md",
    "docs/showcase/presentation.json",
    "docs/showcase/Healthcare-Portal-Final.pptx",
    "docs/showcase/Healthcare-Portal-Final.pdf",
    "docs/showcase/Healthcare-Portal-Final.html",
    "docs/showcase/FINAL-PRESENTATION.md",
    "docs/showcase/FINAL-REPORT.md",
    "docs/showcase/FINAL-SUBMISSION.md",
    "docs/showcase/PROJECT-FINAL-SNAPSHOT.json",
    "docs/showcase/PRODUCT-VALUE-ASSESSMENT.md",
    "docs/showcase/OUTCOME-EVIDENCE-SHEET.md",
    "docs/showcase/TEAM-RETROSPECTIVE.md",
    "docs/showcase/FINAL-ARTIFACT-CHECK.json",
    "tools/README-docs.md",
    "tools/update_final_deck.mjs",
    "tools/print_handover_deck.mjs",
    "docs/showcase/Healthcare-Portal-Cover.png",
    "tools/package_final_submission.py",
    "docs/ai-skills/README.md",
    "docs/ai-skills/SOURCES.md",
    "docs/ai-skills/VALIDATION.md",
    "docs/ai-skills/PROMPTS.md",
    "docs/ai-skills/manifest.json",
    "docs/ai-skills/USAGE-LOG.csv",
    ".agents/skills/README.md",
    ".agents/skills/PM-SKILLS-SOURCE.md",
    ".agents/skills/PM-SKILLS-LICENSE",
    "tools/skill_records.py",
    "tools/test_skill_records.py",
    "tools/verify_course_deliverables.py",
    "docs/showcase/EVIDENCE-REGISTER.md",
    "docs/course/document-validation.json",
    "README.md",
    "docs/SUBMISSION-INDEX.md",
    "docs/PROJECT-MAP.md",
    "docs/course/SDLC-AUDIT.md",
    "docs/course/SDLC-AUDIT.json",
    "docs/implementation/DATABASE-DESIGN.md",
    "docs/implementation/TEST-EXECUTION-REPORT.md",
    "docs/implementation/README.md",
    "docs/implementation/PRODUCT-GALLERY.md",
    "docs/product-requirements/README.md",
    "tools/audit_sdlc_repository.py",
    "tools/test_sdlc_inventory.py",
    "docs/archive/README.md"
]
EXCLUDED_FILES = [
    ".agents/skills/healthcare-po-discovery/SKILL.md",
    ".agents/skills/healthcare-ba-requirements/SKILL.md",
    ".agents/skills/healthcare-dev-change/SKILL.md",
    ".agents/skills/healthcare-qa-evidence/SKILL.md",
    "docs/ai-skills/examples/po-opportunity-review.md",
    "docs/ai-skills/examples/ba-date-and-booking-review.md",
    "docs/ai-skills/examples/dev-handoff-plan.md",
    "docs/ai-skills/examples/qa-release-assessment.md",
    "docs/ai-skills/examples/ba-w05-w16-w18-2026-12-18.md",
    "docs/showcase/SUBMISSION-READINESS.md",
    "docs/course/OPEN-ACTIONS.md",
    "docs/showcase/REHEARSAL-PREP.md",
    "docs/showcase/CONTRIBUTION-CONFIRMATION.md",
    "docs/agile/OWNER-NEXT-INPUTS.md"
]

def main():
    snapshot = json.loads((ROOT / "docs/showcase/PROJECT-FINAL-SNAPSHOT.json").read_text(encoding="utf-8"))
    sha = snapshot["mainSha"]
    if len(sha) != 40 or any(x not in "0123456789abcdef" for x in sha):
        raise ValueError("Expected exact source SHA")
    missing = [x for x in OVERLAYS if not (ROOT / x).is_file()]
    if missing:
        raise ValueError("Missing artifacts: " + str(missing))
    output = ROOT / "local-only/final-submission"
    output.mkdir(parents=True, exist_ok=True)
    base = output / "source-main.zip"
    subprocess.run(["git", "archive", "--format=zip", "--output=" + str(base), sha],
                   cwd=ROOT, check=True)
    prefix = "Healthcare-Portal-Final/"
    payload = {}
    with zipfile.ZipFile(base) as z:
        for item in z.infolist():
            if item.is_dir() or item.filename in EXCLUDED_FILES:
                continue
            name = PurePosixPath(item.filename)
            if name.is_absolute() or ".." in name.parts:
                raise ValueError("Unsafe archive path")
            if ".git" in name.parts or "local-only" in name.parts or "node_modules" in name.parts:
                raise ValueError("Private/generated path in source archive")
            if name.name.startswith(".env") and name.name != ".env.example":
                raise ValueError("Environment credentials must not be packaged")
            payload[prefix + "repository/" + item.filename] = z.read(item)
    for name in OVERLAYS:
        payload[prefix + "repository/" + name] = (ROOT / name).read_bytes()
    # Preserve citations to working records without bundling internal coordination pages.
    for name, data in list(payload.items()):
        if not name.endswith(".md"):
            continue
        relative = name.removeprefix(prefix + "repository/")
        def source_link(match):
            target = match.group(2)
            if target.startswith(("http:", "https:", "#")):
                return match.group(0)
            path, separator, fragment = target.partition("#")
            resolved = posixpath.normpath(posixpath.join(posixpath.dirname(relative), path))
            if resolved in EXCLUDED_FILES:
                url = "https://github.com/icurff/chuyende3/blob/main/" + resolved
                return match.group(1) + url + (separator + fragment if separator else "") + match.group(3)
            return match.group(0)
        text = re.sub(r"(\[[^\]\n]*\]\()([^)\n]+)(\))", source_link, data.decode("utf-8"))
        payload[name] = text.encode("utf-8")
    for name in ["Healthcare-Portal-Final.pptx", "Healthcare-Portal-Final.pdf"]:
        payload[prefix + name] = (ROOT / "docs/showcase" / name).read_bytes()
    readme = '# Healthcare Portal — Bộ nộp cuối kỳ\n\nMở [PowerPoint](Healthcare-Portal-Final.pptx) để trình bày hoặc dùng [PDF](Healthcare-Portal-Final.pdf).\n\n[Mục lục sáu đầu ra](repository/docs/showcase/FINAL-SUBMISSION.md) là trang bắt đầu đọc hồ sơ.\n\n| Đầu ra | Nơi xem |\n|---|---|\n| Final Working Product | [Hướng dẫn chạy](repository/apps/web/README.md), [web](https://chuyende3.vercel.app) |\n| Complete SDLC Artifact Repository | [Mục lục](repository/docs/README.md), [36 đầu ra](repository/docs/course/SYLLABUS-CHECKLIST.md) |\n| AI Skills Kit | [Skill nguồn và minh chứng](repository/docs/ai-skills/README.md) |\n| Product Value Assessment | [Đánh giá giá trị](repository/docs/showcase/PRODUCT-VALUE-ASSESSMENT.md) |\n| Final Presentation | PPTX/PDF ở thư mục này, [lời dẫn](repository/docs/showcase/FINAL-PRESENTATION.md) |\n| Team Retrospective | [Tổng kết từ hồ sơ](repository/docs/showcase/TEAM-RETROSPECTIVE.md) |\n\n[Báo cáo tổng kết](repository/docs/showcase/FINAL-REPORT.md), [kịch bản demo](repository/docs/showcase/DEMO-SCRIPT.md).\n\nMã nguồn nằm trong repository, tự cấu hình Supabase theo .env.example. Gói không chứa .git, node_modules hoặc .env.local. Mã nền main: ' + sha + '\n\nBản nộp gồm mã nguồn và hồ sơ sáu đầu ra. Tài liệu điều phối lưu trong repository; kết quả và giới hạn kiểm chứng theo các nguồn được dẫn.\n'
    payload[prefix + "START-HERE.md"] = readme.encode("utf-8")
    metadata = {
        "baseMainSha": sha,
        "documentationOverlays": OVERLAYS,
        "excludedFromSubmission": EXCLUDED_FILES,
        "projectSnapshot": "repository/docs/showcase/PROJECT-FINAL-SNAPSHOT.json",
        "notNewApplicationTestRun": True,
        "uncommittedApplicationExperimentsIncluded": False,
    }
    payload[prefix + "SUBMISSION-METADATA.json"] = (json.dumps(metadata, ensure_ascii=False, indent=2) + "\n").encode("utf-8")
    manifest = "sha256,path\n" + "".join(hashlib.sha256(data).hexdigest() + "," + name.removeprefix(prefix) + "\n"
                                           for name, data in sorted(payload.items()))
    payload[prefix + "FILE-MANIFEST.csv"] = manifest.encode("utf-8")
    target = output / "Healthcare-Portal-Final-Submission.zip"
    with zipfile.ZipFile(target, "w", zipfile.ZIP_DEFLATED, compresslevel=6) as z:
        for name, data in sorted(payload.items()):
            z.writestr(name, data)
    with zipfile.ZipFile(target) as z:
        assert z.testzip() is None
        for name, data in payload.items():
            assert hashlib.sha256(z.read(name)).digest() == hashlib.sha256(data).digest()
        assert len(z.namelist()) == len(payload)
    checksum = hashlib.sha256(target.read_bytes()).hexdigest()
    (output / "Healthcare-Portal-Final-Submission.sha256").write_text(checksum + "  " + target.name + "\n", encoding="ascii")
    print(json.dumps({"zip": str(target), "files": len(payload), "bytes": target.stat().st_size,
                      "baseMainSha": sha, "archiveReadback": "PASS",
                      "applicationTestRun": False}, ensure_ascii=False, indent=2))

if __name__ == "__main__":
    main()
