"""Create the two-page SAMPLE brochure from exported site configuration.

Requires reportlab and Pillow. The handover guide recommends replacing this
sample with the client's approved brochure before switching to client mode.
"""
import argparse
import json
from pathlib import Path
from xml.sax.saxutils import escape

from PIL import Image, ImageOps
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import ImageReader
from reportlab.platypus import Paragraph
from reportlab.lib.styles import ParagraphStyle

parser = argparse.ArgumentParser()
parser.add_argument("--data", required=True)
parser.add_argument("--output", required=True)
args = parser.parse_args()
data = json.loads(Path(args.data).read_text(encoding="utf-8"))
brand, contact = data["brand"], data["contact"]
root = Path(__file__).resolve().parent.parent
destination = Path(args.output)
destination.parent.mkdir(parents=True, exist_ok=True)
width, height = 595.28, 841.89
ink, gold, paper, muted = map(HexColor, ("#101214", "#ECC681", "#F4F0E7", "#9FA09D"))
pdf = canvas.Canvas(str(destination), pagesize=(width, height))
pdf.setTitle(f'{brand["name"]} {brand["suffix"]} - Sample Company Profile')
pdf.setAuthor(brand["name"])

def line(x1, y1, x2, y2, color=gold, weight=0.5):
    pdf.setStrokeColor(color); pdf.setLineWidth(weight); pdf.line(x1, y1, x2, y2)

def text(value, x, y, size=10, color=paper, font="Helvetica"):
    pdf.setFillColor(color); pdf.setFont(font, size); pdf.drawString(x, y, value)

def paragraph(value, x, y, available, size=11, color=paper, leading=None):
    style = ParagraphStyle("body", fontName="Helvetica", fontSize=size, leading=leading or size*1.55, textColor=color)
    paragraph = Paragraph(value, style)
    _, actual_height = paragraph.wrap(available, 1000)
    paragraph.drawOn(pdf, x, y-actual_height)
    return actual_height

def footer(number, dark=True):
    color = muted if dark else HexColor("#64655F")
    line(42, 49, width-42, 49, HexColor("#4A463D") if dark else HexColor("#CAC4B7"))
    text("SAMPLE PROFILE / ILLUSTRATIVE IMAGERY", 42, 31, 7, color)
    pdf.setFillColor(color);pdf.setFont("Helvetica",8);pdf.drawRightString(width-42,31,f"0{number} / 02")

# Cover: a restrained construction plate with photography and a measured grid.
pdf.setFillColor(ink);pdf.rect(0,0,width,height,fill=1,stroke=0)
for x in range(42,555,42):line(x,90,x,760,HexColor("#212426"),0.25)
for y in range(90,761,42):line(42,y,width-42,y,HexColor("#212426"),0.25)
logo = root / "public" / brand["logoPath"].lstrip("/")
if logo.exists():pdf.drawImage(ImageReader(str(logo)),42,737,width=31,height=47,mask="auto",preserveAspectRatio=True)
text("COMPANY PROFILE",88,768,9,gold)
text("SAMPLE EDITION",88,752,8,muted)
paragraph(escape(brand["name"]),42,700,510,32,paper,36)
text(brand["suffix"].upper(),44,609,10,gold)
line(42,585,width-42,585)
text("Construction.",42,532,43,paper)
text("Considered.",42,484,43,gold)
paragraph("Construction management, general contracting and interior finishing. A considered approach to the people, materials and details behind a building.",44,451,420,11,HexColor("#CBCBC4"))
with Image.open(root/"public/imagery/structural-construction.webp") as source:
    photo=ImageOps.fit(source.convert("RGB"),(1200,500),method=Image.Resampling.LANCZOS)
    pdf.drawImage(ImageReader(photo),42,156,width=width-84,height=212,mask="auto")
text(f'SINCE {brand["establishedYear"]}',42,120,9,gold)
text("FROM A CLEAR BRIEF TO CAREFUL WORK.",155,120,8,muted)
footer(1)
pdf.showPage()

# Inside page: useful capabilities and an honest next step, without invented proof.
pdf.setFillColor(paper);pdf.rect(0,0,width,height,fill=1,stroke=0)
text(brand["name"].upper(),42,786,9,HexColor("#665A42"))
text("CAPABILITIES / APPROACH",42,747,8,HexColor("#79500F"))
paragraph("From the first conversation<br/>to the finishing detail.",42,718,510,29,ink,33)
services=[
    ("01", "General contracting", "Coordination of people, materials and site work around the project scope."),
    ("02", "Construction management", "Planning, practical scheduling and clear communication through the work."),
    ("03", "Interior finishing", "Considered materials, edges and finishes that bring a space together."),
]
for index,(number,title,description) in enumerate(services):
    top=601-index*87
    line(42,top+16,width-42,top+16,HexColor("#CEC8BA"))
    text(number,42,top-3,13,HexColor("#79500F"))
    text(title,84,top-3,17,ink)
    paragraph(description,84,top-18,445,10,HexColor("#64655F"),15)
line(42,346,width-42,346,HexColor("#CEC8BA"))
text("A CLEARER PROJECT BRIEF",42,319,8,HexColor("#79500F"))
paragraph("Start with the work you need, the project location, an approximate area or budget, and the priorities you want us to understand. A useful conversation starts with useful details.",42,298,490,11,HexColor("#4F534B"))
pdf.setFillColor(ink);pdf.rect(42,132,width-84,78,fill=1,stroke=0)
text("START A CONVERSATION",58,187,8,gold)
text(contact["email"],58,160,13,paper)
pdf.linkURL("mailto:"+contact["email"],(58,153,500,174),relative=0)
paragraph("Sample company profile. Replace this document with approved company information before client handover. Photographs are illustrative; no completed projects, registration details, office address or phone number are asserted here.",42,108,510,7,HexColor("#64655F"),10)
footer(2,False)
pdf.save()
print(destination)
