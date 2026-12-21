"""Check course deliverables, provenance statuses, links and generated slide artifacts."""
import csv
import json
import re
import sys
import zipfile
from collections import Counter
from pathlib import Path
from urllib.parse import unquote
from research_records import validate_records
from skill_records import validate_skill_records
from audit_sdlc_repository import inspect_repository

ROOT = Path(__file__).resolve().parents[1]
def csv_rows(path):
    with (ROOT / path).open(encoding="utf-8", newline="") as stream:
        return list(csv.DictReader(stream))

def check():
    errors = []
    def expect(ok, message):
        if not ok:
            errors.append(message)
    syllabus = csv_rows("docs/course/SYLLABUS-CHECKLIST.csv")
    expect(len(syllabus) == 36, "Expected 36 syllabus deliverables")
    expect(dict(Counter(x["week"] for x in syllabus)) ==
           {"1": 6, "2": 8, "3": 5, "4": 5, "5": 6, "6": 6}, "Unexpected weekly counts")
    for item in syllabus:
        expect((ROOT / item["artifact"]).exists(), "Missing syllabus artifact: " + item["artifact"])
    ac = csv_rows("docs/product-requirements/AC-SIGNOFF.csv")
    story_text = (ROOT / "docs/product-requirements/USER-STORIES.md").read_text(encoding="utf-8")
    ids = re.findall(r"\*\*(US-W[0-9]{2}-AC[0-9]+):", story_text)
    expect(len(ac) == 84 and {x["ac_id"] for x in ac} == set(ids), "AC register differs from story source")
    scenarios = csv_rows("docs/uat/SCENARIOS.csv")
    expect(len(scenarios) == 12, "UAT scenario count differs")
    errors.extend(validate_records(
        ROOT, ac, scenarios, csv_rows("docs/uat/RESULTS.csv"),
        csv_rows("docs/agile/MEETING-LOG.csv")))
    expect(len(csv_rows("docs/showcase/MEMBER-CONTRIBUTIONS.csv")) == 9, "Expected nine contribution slots")
    manifest = json.loads((ROOT / "docs/ai-skills/manifest.json").read_text(encoding="utf-8"))
    errors.extend(validate_skill_records(ROOT, manifest))
    skill_paths = sorted(ROOT / x["path"] for x in manifest if x.get("path"))
    applied_skills = [x for x in manifest if x["status"].startswith("APPLIED_")]
    log = csv_rows("docs/ai-skills/USAGE-LOG.csv")
    expect({(x["skill"], x["status"]) for x in log} ==
           {(x["name"], x["status"]) for x in manifest}, "Skill log/manifest mismatch")
    simulations = csv_rows("docs/simulation/SIMULATED-UAT.csv")
    expect(len(simulations) == 12 and all(
        x["source_type"] == "AI_SIMULATION" and x["simulated_status"].startswith("SIMULATED_")
        and x["actual_execution"] == "NOT_RUN" for x in simulations), "Simulation provenance mismatch")
    github = json.loads((ROOT / "docs/agile/github-scrum-index.json").read_text(encoding="utf-8"))
    expect(len(github["items"]) == 12, "GitHub issue index should have 12 tasks")
    expect(len({x["issue_number"] for x in github["items"]}) == 12, "Duplicate issue mapping")
    expect(github["project"]["status"] == "CONFIGURED", "GitHub Project setup incomplete")
    verification = json.loads((ROOT / "docs/agile/github-project-verification.json").read_text(encoding="utf-8"))
    expected_items = 16 + len(github.get("completed_items", [])) + len(github.get("merged_pull_requests", []))
    expect(verification["item_count"] == expected_items and verification["team_access"]["collaborator_mutation_count"] == 3,
           "Unexpected project item/access snapshot")
    completed = json.loads((ROOT / "docs/agile/completed-work.json").read_text(encoding="utf-8"))["items"]
    expect(len(completed) == len(github.get("completed_items", [])), "Completed record/index mismatch")
    for item in completed:
        expect(item["status"] == "Done" and item["sprint"] is None and item.get("assignee_at_backfill", item.get("assignee")) is None,
               "Backfilled work unexpectedly assigned historical Sprint/owner")
        expect(bool(item["evidence_paths"]), "Completed work lacks evidence")
        for source in item["evidence_paths"]:
            expect((ROOT / source).is_file(), "Completed evidence missing: " + source)
    expect(all(x["state"] == "MERGED" and x["mergedAt"] for x in github.get("merged_pull_requests", [])),
           "A non-merged PR was classified as a merged reference")
    assignments = json.loads((ROOT / "docs/agile/assignments.json").read_text(encoding="utf-8"))
    expect(assignments["verification"]["verified_items"] == expected_items and
           assignments["verification"]["unassigned_items"] == 0 and assignments["verification"]["states_unchanged"],
           "Assignment readback incomplete")
    assigned = assignments["backlog"]
    expect(len(assigned) == 15 and {x["issue_number"] for x in assigned} ==
           {x["issue_number"] for x in github["items"]} | {7, 10, 13}, "Backlog assignment coverage differs")
    allowed = {"thuan09523", "il2dottore", "icurff", "nguyenthaison2408"}
    expect(all(x["primary_assignee"] in allowed - {"nguyenthaison2408"} for x in assigned),
           "Backlog primary owner differs from the requested three developers")
    expect(all(set(x["support"]) <= allowed for x in assigned), "Unexpected collaborator")
    current = assignments.get("current_assignments", [])
    if current:
        expect(len(current) == 12 and len({x["issue_number"] for x in current}) == 12,
               "Current task ownership coverage differs")
        index_owners = {x["issue_number"]: x["primary_assignee"] for x in github["items"]}
        expect({x["issue_number"] for x in current} == set(index_owners),
               "Current assignment/index issue set differs")
        expect(all(x["primary_assignee"] in allowed and
                   x["primary_assignee"] == index_owners.get(x["issue_number"]) for x in current),
               "Current assignment/index owner differs")
    snapshot = assignments["verification"]["snapshot"]
    expect(len(snapshot) == expected_items and all(len(x["assignees"]) >= 1 for x in snapshot),
           "A project item has no assignee")
    graph = {x["issue_number"]: x["depends_on"] for x in assigned}
    visited, active = set(), set()
    def visit(number):
        if number in active:
            return False
        if number in visited:
            return True
        active.add(number)
        for parent in graph.get(number, []):
            if parent not in graph or not visit(parent):
                return False
        active.remove(number)
        visited.add(number)
        return True
    expect(all(visit(number) for number in graph), "Backlog dependencies have a cycle or unknown issue")
    slides = json.loads((ROOT / "docs/showcase/presentation.json").read_text(encoding="utf-8"))["slides"]
    deck = ROOT / "docs/showcase/Healthcare-Portal-Final.pptx"
    with zipfile.ZipFile(deck) as archive:
        page_names = [x for x in archive.namelist() if re.fullmatch(r"ppt/slides/slide[0-9]+.xml", x)]
        notes = [x for x in archive.namelist() if re.fullmatch(r"ppt/notesSlides/notesSlide[0-9]+.xml", x)]
        expect(len(page_names) == len(slides) == 16, "PowerPoint slide count differs")
        expect(len(notes) == 16, "Missing speaker notes")
    pdf = (ROOT / "docs/showcase/Healthcare-Portal-Final.pdf").read_bytes()
    expect(len(re.findall(rb"/Type\s*/Page\b", pdf)) == 16, "PDF page count differs")
    directories = ["docs/course", "docs/agile", "docs/ai-skills", "docs/uat",
                   "docs/release", "docs/showcase", "docs/simulation", ".github/ISSUE_TEMPLATE", "tools",
                   "docs/implementation/reviews"]
    candidates = {path.relative_to(ROOT).as_posix()
                  for folder in directories for path in (ROOT / folder).rglob("*") if path.is_file()}
    candidates.update(path.relative_to(ROOT).as_posix() for path in skill_paths)
    candidates.update([".github/pull_request_template.md", "README.md", "docs/README.md", "docs/FILE-LOCATIONS.md", "docs/PROJECT-MAP.md", "docs/PROJECT-ROADMAP.md",
        "docs/design-prototype/prototype/README.md",
        "docs/implementation/README.md", "docs/implementation/SUPABASE-CONTRACT.md",
        "docs/implementation/VERCEL-DEPLOY.md",
        "docs/implementation/reviews/PR19-FINAL-REVIEW.md",
        "docs/implementation/reviews/INTEGRATION-PR49-59.md",
        "docs/implementation/evidence/integration-pr49-59/summary.json",
        "docs/implementation/evidence/integration-pr49-59/hosted-readonly.json",
        "docs/implementation/evidence/2026-12-13/pr19-final-review/summary.json",
        "docs/implementation/evidence/2026-12-13/pr19-final-review/hosted-readonly.json",
        "docs/product-requirements/PRD.md",
        "docs/product-requirements/PRODUCT-BACKLOG.md", "docs/product-requirements/README.md",
        "docs/product-requirements/TRACEABILITY.md", "docs/product-requirements/AC-SIGNOFF.csv",
        "docs/research-discovery/findings/problem-statement.md",
        "docs/research-discovery/findings/opportunity-backlog.md",
        "docs/research-discovery/findings/business-goals-outcomes.md",
        "docs/research-discovery/findings/opportunity-canvas.md",
        "docs/research-discovery/findings/root-cause-hypotheses.md",
        "docs/research-discovery/validation/fieldwork-pack.md",
        "docs/research-discovery/prioritized-assumptions.md",
        "docs/team/TASK-TRACKER.md", "docs/team/handoffs/patient-handoff-fe1-12.md",
        "docs/team/handoffs/member-02-handoff.md"])
    candidates = sorted(candidates)
    checked = []
    for relative in candidates:
        if not relative.startswith(("docs/", "tools/", ".github/ISSUE_TEMPLATE/", ".github/pull_request_template.md", ".agents/skills/")) and relative != "README.md":
            continue
        path = ROOT / relative
        if path.suffix not in (".md", ".csv", ".json", ".py", ".mjs", ".txt", ".html"):
            continue
        raw = path.read_bytes()
        expect(not raw.startswith(b"\xef\xbb\xbf"), "UTF-8 BOM: " + relative)
        try:
            content = raw.decode("utf-8")
        except UnicodeDecodeError:
            errors.append("Invalid UTF-8: " + relative)
            continue
        expect("\ufffd" not in content, "Replacement character: " + relative)
        if path.suffix == ".md":
            for target in re.findall(r"\[[^\]\n]*\]\(([^)\n]+)\)", content):
                target = target.strip("<>").split("#", 1)[0]
                if not target or re.match(r"[a-zA-Z][a-zA-Z0-9+.-]*:", target):
                    continue
                expect((path.parent / unquote(target)).exists(),
                       "Broken relative link: " + relative + " -> " + target)
        checked.append(relative)
    sdlc = inspect_repository(ROOT)
    errors.extend(sdlc["errors"])
    result = {"kind": "document-artifact-validation", "sdlcNonemptyArtifacts": sdlc["nonemptyArtifacts"],
              "sdlcLocalLinksChecked": sdlc["localLinksChecked"], "notApplicationTestRun": True,
              "syllabusRows": len(syllabus), "acceptanceCriteria": len(ac), "uatScenarios": len(scenarios),
              "skills": len(applied_skills), "skillRegistryEntries": len(manifest), "skillFiles": len(skill_paths), "slides": len(slides), "pdfPages": 16,
              "checkedTextFiles": len(checked), "errors": errors}
    print(json.dumps(result, ensure_ascii=True, indent=2))
    return result

if __name__ == "__main__":
    result = check()
    if "--write-report" in sys.argv:
        target = ROOT / "docs/course/document-validation.json"
        target.write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    raise SystemExit(bool(result["errors"]))
