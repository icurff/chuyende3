"""Inventory SDLC files and local Markdown paths, without inventing activity results."""
from pathlib import Path
from collections import Counter
from urllib.parse import unquote
from datetime import datetime, timezone
import argparse
import csv
import json
import re

ROOT = Path(__file__).resolve().parents[1]

def local_links(text):
    fence = chr(96) * 3
    text = re.sub(r"(?ms)^" + fence + r".*?^" + fence + r"\s*|^~~~.*?^~~~\s*", "", text)
    for raw in re.findall(r"\[[^\]\n]*\]\(([^)\n]+)\)", text):
        raw = raw.strip()
        raw = raw[1:raw.index(">")] if raw.startswith("<") and ">" in raw else raw.split(' "')[0]
        raw = raw.split("#", 1)[0].split("?", 1)[0]
        if raw and not re.match(r"[a-zA-Z][a-zA-Z0-9+.-]*:", raw):
            yield unquote(raw)

def read_csv(root, relative):
    with (Path(root) / relative).open(encoding="utf-8", newline="") as f:
        return list(csv.DictReader(f))

def inspect_repository(root):
    root = Path(root).resolve()
    errors, inventory = [], []
    for row in read_csv(root, "docs/course/SYLLABUS-CHECKLIST.csv"):
        file = (root / row["artifact"]).resolve()
        exists = file.is_relative_to(root) and file.is_file()
        size = file.stat().st_size if exists else 0
        if not exists or not size:
            errors.append("Missing/empty artifact: " + row["id"] + " " + row["artifact"])
        inventory.append(dict(row, file_exists=exists, bytes=size))
    documents = [root / "README.md", *sorted((root / "docs").rglob("*.md"))]
    count = 0
    for file in documents:
        if not file.is_file():
            errors.append("Missing entry point: " + str(file.relative_to(root)))
            continue
        text = file.read_text(encoding="utf-8")
        if "\ufffd" in text:
            errors.append("Replacement character: " + file.relative_to(root).as_posix())
        for target in local_links(text):
            count += 1
            path = (file.parent / target).resolve()
            if not path.is_relative_to(root) or not path.exists():
                errors.append("Broken local link: " + file.relative_to(root).as_posix() + " -> " + target)
    sources = {
        "research": "docs/research-discovery/validation/2026-12-02/evidence-register.csv",
        "uat": "docs/uat/RESULTS.csv", "meetings": "docs/agile/MEETING-LOG.csv",
        "ac": "docs/product-requirements/AC-SIGNOFF.csv",
        "contributions": "docs/showcase/MEMBER-CONTRIBUTIONS.csv",
    }
    registers = {}
    for name, relative in sources.items():
        if not (root / relative).is_file():
            errors.append("Missing source register: " + relative)
            registers[name] = dict(path=relative, exists=False, rows=None)
            continue
        data = read_csv(root, relative)
        record = dict(path=relative, exists=True, rows=len(data))
        key = "status" if name == "ac" else "review_status" if name == "contributions" else None
        if key:
            record["status_counts"] = dict(Counter(x.get(key, "") for x in data))
        registers[name] = record
    return dict(kind="sdlc-artifact-inventory", checkedAt=datetime.now(timezone.utc).isoformat(),
                notApplicationTestRun=True, scope="Artifact presence, local Markdown file paths, source-register counts; not anchors, external URLs or live backend",
                deliverables=len(inventory), nonemptyArtifacts=sum(x["file_exists"] and x["bytes"] > 0 for x in inventory),
                markdownDocuments=len(documents), localLinksChecked=count, registers=registers, inventory=inventory, errors=errors)

def write_report(root, report):
    dest = Path(root) / "docs/course"
    (dest / "SDLC-AUDIT.json").write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    lines = [
        "# Kiểm kê đầu ra SDLC của Healthcare Portal", "",
        "[Mục lục dành cho giảng viên](../SUBMISSION-INDEX.md) · [Ma trận học phần](SYLLABUS-CHECKLIST.md) · [Dữ liệu kiểm kê](SDLC-AUDIT.json)", "",
        "## Kết quả rà hồ sơ", "",
        f"- {report['nonemptyArtifacts']}/{report['deliverables']} mục có file không rỗng.",
        f"- Đã kiểm {report['markdownDocuments']} file Markdown và {report['localLinksChecked']} đường dẫn nội bộ.",
        f"- Số lỗi file/liên kết: {len(report['errors'])}.",
        "- Đây là kiểm tổ chức artifact, không phải chạy lại app hoặc nghiệm thu người dùng.", "",
        "## Phần thực tế còn thiếu theo sổ nguồn", "",
    ]
    for name, label in [("research", "Nghiên cứu"), ("uat", "Kết quả UAT"), ("meetings", "Biên bản họp"), ("ac", "Chữ ký AC"), ("contributions", "Xác nhận đóng góp")]:
        x = report["registers"][name]
        states = ", ".join(str(v) + " " + k for k, v in x.get("status_counts", {}).items())
        lines.append(f"- {label}: {x['rows']} dòng" + (", " + states if states else "") + f"; [mở nguồn](../../{x['path']}).")
    lines += ["", "Đánh giá giá trị hiện là định tính khi chưa có outcome thực. Retrospective là phân tích artifact khi chưa có biên bản phiên nhóm. Không tự điền kết quả hoặc chữ ký.", "",
              "## Đầu ra bổ sung để nộp dễ xem", "",
              "- [Trang bắt đầu cho giảng viên](../SUBMISSION-INDEX.md).",
              "- [Thiết kế database/ERD](../implementation/DATABASE-DESIGN.md), phân biệt FK vật lý với liên kết JSON.",
              "- [Báo cáo kiểm thử tổng hợp](../implementation/TEST-EXECUTION-REPORT.md), giữ nguồn local/hosted theo phiên.",
              "- Đồng bộ mục lục gốc và đường dẫn ma trận.", "",
              "## Kiểm kê 36 mục", "",
              "| Mã | Đầu ra | Artifact | Có file | Trạng thái nội dung |",
              "|---|---|---|---|---|"]
    for x in report["inventory"]:
        lines.append(f"| {x['id']} | {x['deliverable']} | [Mở](../../{x['artifact']}) | {'Có' if x['file_exists'] and x['bytes'] else 'Thiếu'} | {x['status_and_remaining'].replace('|', '/')} |")
    if report["errors"]:
        lines += ["", "## Lỗi cần sửa", ""] + ["- " + x for x in report["errors"]]
    lines += ["", "Dựng từ ma trận bằng tools/audit_sdlc_repository.py. Số file hiện diện không thay thế hoạt động nghiên cứu/UAT hoặc chữ ký. Project Done giữ theo phạm vi người phụ trách đóng.", ""]
    (dest / "SDLC-AUDIT.md").write_text("\n".join(lines), encoding="utf-8")

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--write", action="store_true")
    args = parser.parse_args()
    report = inspect_repository(ROOT)
    if args.write:
        write_report(ROOT, report)
        report = inspect_repository(ROOT)
        write_report(ROOT, report)
    print(json.dumps({k: v for k, v in report.items() if k not in ("inventory", "registers")}, ensure_ascii=True, indent=2))
    raise SystemExit(bool(report["errors"]))
