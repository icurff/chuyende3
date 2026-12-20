"""Build editable PowerPoint and printable HTML from the project presentation JSON."""
import argparse
import html
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
LOCAL_DEPS = ROOT / "local-only/document-tools"
if LOCAL_DEPS.exists():
    sys.path.insert(0, str(LOCAL_DEPS))

from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.util import Inches, Pt

PRIMARY = "006194"
TEAL = "00897B"
INK = "172B45"
MUTED = "52677C"
BG = "F5F8FC"
BORDER = "E3EAF2"

def color(value):
    return RGBColor.from_string(value)

def rectangle(slide, x, y, width, height, fill, border=None):
    shape = slide.shapes.add_shape(
        MSO_SHAPE.ROUNDED_RECTANGLE, Inches(x), Inches(y), Inches(width), Inches(height)
    )
    shape.fill.solid()
    shape.fill.fore_color.rgb = color(fill)
    if border:
        shape.line.color.rgb = color(border)
    else:
        shape.line.fill.background()
    return shape

def text(slide, value, x, y, width, height, size=20, fill=INK, bold=False):
    shape = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(width), Inches(height))
    frame = shape.text_frame
    frame.word_wrap = True
    frame.margin_left = frame.margin_right = Inches(0.01)
    frame.margin_top = frame.margin_bottom = Inches(0.01)
    for index, line in enumerate(value.split("\n")):
        paragraph = frame.paragraphs[0] if index == 0 else frame.add_paragraph()
        paragraph.text = line
        paragraph.font.name = "Arial"
        paragraph.font.size = Pt(size)
        paragraph.font.bold = bold
        paragraph.font.color.rgb = color(fill)
        paragraph.space_after = Pt(10)
    return shape

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--source", type=Path, default=ROOT / "docs/showcase/presentation.json")
    args = parser.parse_args()
    data = json.loads(args.source.read_text(encoding="utf-8"))
    dest = args.source.parent
    presentation = Presentation()
    presentation.slide_width = Inches(13.333)
    presentation.slide_height = Inches(7.5)
    presentation.core_properties.title = data["title"]
    presentation.core_properties.subject = "Course handover; evidence and pending validation"
    presentation.core_properties.author = "Healthcare Portal - agent-assisted draft for team review"
    sections = []
    esc = html.escape
    for number, item in enumerate(data["slides"], 1):
        slide = presentation.slides.add_slide(presentation.slide_layouts[6])
        slide.background.fill.solid()
        slide.background.fill.fore_color.rgb = color(BG)
        rectangle(slide, 0, 0, 0.16, 7.5, PRIMARY)
        text(slide, item["subtitle"], 0.55, 0.32, 12, 0.3, 11, TEAL, True)
        text(slide, item["title"], 0.55, 0.89, 12.1, 0.68, 30, INK, True)
        rectangle(slide, 9.18, 1.95, 3.55, 4.72, PRIMARY)
        text(slide, item["aside"], 9.46, 2.23, 2.97, 4.1, 19, "FFFFFF")
        cards = []
        for index, (heading, body) in enumerate(item["points"]):
            y = 1.95 + index * 1.62
            rectangle(slide, 0.55, y, 8.28, 1.48, "FFFFFF", BORDER)
            text(slide, heading, 0.83, y + 0.15, 7.75, 0.36, 17, TEAL, True)
            text(slide, body, 0.83, y + 0.58, 7.65, 0.77, 20, INK)
            cards.append("<article><h2>" + esc(heading) + "</h2><p>" + esc(body) + "</p></article>")
        footer = "HEALTHCARE PORTAL  /  AGILE & SCRUM"
        text(slide, footer, 0.55, 7.02, 9.6, 0.22, 9, MUTED)
        text(slide, f"{number:02d} / {len(data['slides']):02d}", 11.8, 7.01, 1, 0.24, 10, MUTED)
        slide.notes_slide.notes_text_frame.text = item["notes"]
        sections.append(
            '<section class="slide"><div class="kicker">' + esc(item["subtitle"]) +
            '</div><h1>' + esc(item["title"]) + '</h1><div class="layout"><main>' +
            "".join(cards) + '</main><aside>' + esc(item["aside"]).replace("\n", "<br>") +
            '</aside></div><footer>' + footer + f'<span>{number:02d} / {len(data["slides"]):02d}' +
            '</span></footer></section>'
        )
    presentation.save(dest / "Healthcare-Portal-Final.pptx")
    style = """
    * {box-sizing:border-box} @page {size:1280px 720px;margin:0}
    body{margin:0;font-family:Arial,sans-serif;color:#172B45;background:#F5F8FC}
    .slide{width:1280px;height:720px;padding:32px 52px;position:relative;
      border-left:15px solid #006194;break-after:page;overflow:hidden}
    .slide:last-child{break-after:auto}.kicker{font-size:15px;color:#00897B;font-weight:700;letter-spacing:1px}
    h1{font-size:38px;line-height:1.15;margin:30px 0 32px}
    .layout{display:grid;grid-template-columns:790px 335px;gap:30px}
    main{display:flex;flex-direction:column;gap:16px}
    article{background:white;border:1px solid #E3EAF2;border-radius:13px;padding:18px 25px;height:143px}
    h2{font-size:21px;margin:0 0 13px;color:#00897B}
    p{font-size:25px;line-height:1.32;margin:0}
    aside{background:#006194;color:white;border-radius:14px;padding:28px;font-size:25px;line-height:1.65}
    footer{position:absolute;bottom:27px;left:52px;right:52px;font-size:12px;color:#52677C}
    footer span{float:right}
    """
    output = '<!doctype html><html lang="vi"><meta charset="utf-8"><title>Healthcare Portal</title>'
    output += "<style>" + style + "</style><body>" + "".join(sections) + "</body></html>"
    (dest / "Healthcare-Portal-Final.html").write_text(output, encoding="utf-8")
    print(json.dumps({"slides": len(data["slides"]), "pptx": str(dest / "Healthcare-Portal-Final.pptx")}))
if __name__ == "__main__":
    main()
