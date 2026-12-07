"""
Builds the resume, public/resume/Rodado-Resume-2026.pdf, from the
portfolio's own data so the two never disagree. Roles, bullets, projects,
links and tools come from app/lib/data.ts (read through Node); only what
exists just for the resume lives here: the summary, the short project
notes, their order, and which bullets make the page.

    python scripts/resume.py

Needs Node 22.18 or newer (it reads the TypeScript data as is) and Python 3
with reportlab and pypdf. The resume is one Letter page: the layout steps
down through a few densities until everything fits, and stops with an
error if nothing does.
"""

import io
import json
import subprocess
import sys
from pathlib import Path
from xml.sax.saxutils import escape

from pypdf import PdfReader
from reportlab import rl_config
from reportlab.lib.colors import HexColor, black
from reportlab.lib.enums import TA_CENTER, TA_RIGHT
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase.pdfmetrics import stringWidth
from reportlab.platypus import HRFlowable, KeepTogether, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "resume" / "Rodado-Resume-2026.pdf"

NAVY, BLUE, GREY = "#17324d", "#2f6b9a", "#56616b"

# Raw compressed streams, not ASCII85: a smaller file, and one Git can tell
# is binary (an all-ASCII PDF would get its line endings rewritten).
rl_config.useA85 = 0

# ── What only the resume says ─────────────────────────────────────────────

NAME = "Jimuel Dave Rodado"
TITLE = "Software Engineer | Computer Engineer"
LOCATION = "Davao City, Philippines"

SUMMARY = (
    "Software Engineer with a Computer Engineering background and 2+ years building healthcare, ERP, CRM, HR, "
    "payroll, and operational systems. Works mainly in Laravel, FilamentPHP, React, and TypeScript, with experience "
    "in Django, Angular, NestJS, MySQL, PostgreSQL, and REST APIs. Comfortable from the database schema up to the "
    "interface, and down to the hardware."
)

# Beside the site's tool groups: the practices the bullets below back up.
ENGINEERING = (
    "RESTful APIs, RBAC, System Integration, Database Design, Migrations, Queues, Clean Architecture, SOLID, Agile"
)

# The site's names, spelled the way recruiters search for them.
RENAME = {"Filament": "FilamentPHP", "Azure": "Azure DevOps"}
GROUP_LABEL = {"Database": "Databases", "Other Tools": "Tools"}

# Which of a role's bullets make the page (all of them when not listed).
BULLETS = {
    "Full Stack Developer": [0, 1, 3],
    "Junior Software Engineer": [0, 1],
    "Software Engineer Intern": [0, 1],
}

# The projects, most relevant first, each with a one-line note; the stack
# and the link come from the site.
PROJECTS = {
    "marrea-erp": "ERP built and maintained for 1+ year across real estate, construction, and hospitality; "
                  "70% faster processing.",
    "velora-motors": "Dealership storefront and staff back office: inventory, budget finder, comparisons, and a "
                     "lead pipeline.",
    "obsentry": "Capstone tracking University of Mindanao vehicles in real time from Arduino GPS, gas, and RFID "
                "sensors.",
    "eingress": "Door lock security and employee monitoring: user management and in/out access records over a "
                "REST API.",
}
PROJECT_EXTRA_TECH = {"velora-motors": ["TypeORM"], "obsentry": ["Socket.io", "Leaflet.js"]}
PLAIN_TECH = {"HTML", "CSS", "GitHub"}

EDUCATION = ("Bachelor of Science in Computer Engineering", "University of Mindanao, Main Campus", "2019 – 2024")

# Body size, leading, space after a bullet or row, space before a heading:
# the roomiest one that keeps the resume on one page wins.
DENSITIES = [
    (9.0, 11.4, 1.0, 6.0),
    (8.8, 11.2, 0.8, 5.0),
    (8.8, 11.0, 0.6, 4.5),
    (8.6, 10.8, 0.6, 4.5),
    (8.4, 10.6, 0.6, 4.5),
]
MARGIN = 43.2  # 0.6 in at the sides; the frame sits a little higher and lower


def site():
    """The portfolio's data, read from the TypeScript module by Node."""
    code = (
        "const d = await import('./app/lib/data.ts');"
        "console.log(JSON.stringify({ email: d.contactEmail, phone: d.contactPhone, url: d.siteUrl,"
        " socials: d.socialLinks, experience: d.experience, projects: d.projects, groups: d.stackGroups }));"
    )
    run = subprocess.run(
        ["node", "--no-warnings", "--input-type=module", "-e", code],
        cwd=ROOT, capture_output=True, text=True, encoding="utf-8",
    )
    if run.returncode != 0:
        sys.exit(f"Could not read app/lib/data.ts with Node:\n{run.stderr}")
    return json.loads(run.stdout)


def bare(url):
    """https://www.linkedin.com/in/x/ -> linkedin.com/in/x"""
    rest = url.split("://", 1)[-1]
    return (rest[4:] if rest.startswith("www.") else rest).rstrip("/")


def link(url, text=None):
    return f'<a href="{escape(url)}">{escape(text or bare(url))}</a>'


def build(data, body, leading, gap, head_gap):
    width = letter[0] - 2 * MARGIN
    s = {
        "name": ParagraphStyle("name", fontName="Helvetica-Bold", fontSize=21, leading=24,
                               alignment=TA_CENTER, textColor=HexColor(NAVY)),
        "title": ParagraphStyle("title", fontName="Helvetica-Bold", fontSize=9.5, leading=12.5,
                                alignment=TA_CENTER, textColor=HexColor(BLUE)),
        "contact": ParagraphStyle("contact", fontName="Helvetica", fontSize=8.2, leading=11,
                                  alignment=TA_CENTER, textColor=HexColor(GREY)),
        "h": ParagraphStyle("h", fontName="Helvetica-Bold", fontSize=10, leading=12, textColor=HexColor(NAVY)),
        "body": ParagraphStyle("body", fontName="Helvetica", fontSize=body, leading=leading, textColor=black),
        "bullet": ParagraphStyle("bullet", fontName="Helvetica", fontSize=body, leading=leading, textColor=black,
                                 leftIndent=10, bulletIndent=1, bulletFontName="Helvetica",
                                 bulletFontSize=body, bulletColor=HexColor(BLUE), spaceAfter=gap),
        "role": ParagraphStyle("role", fontName="Helvetica-Bold", fontSize=9.6, leading=12.5,
                               textColor=HexColor(NAVY)),
        "when": ParagraphStyle("when", fontName="Helvetica-Oblique", fontSize=8.2, leading=12.5,
                               alignment=TA_RIGHT, textColor=HexColor(GREY)),
        "k": ParagraphStyle("k", fontName="Helvetica-Bold", fontSize=8.2, leading=leading - 0.4,
                            textColor=HexColor(NAVY)),
        "v": ParagraphStyle("v", fontName="Helvetica", fontSize=8.2, leading=leading - 0.4, textColor=black),
    }

    def heading(text):
        return [
            Spacer(1, head_gap),
            Paragraph(escape(text.upper()), s["h"]),
            HRFlowable(width="100%", thickness=1, color=HexColor(BLUE), spaceBefore=2, spaceAfter=3.5),
        ]

    def row(left, right, right_width=100):
        """A heading line with a note pinned to the right edge (dates, a link)."""
        table = Table([[left, right]], colWidths=[width - right_width, right_width])
        table.setStyle(TableStyle([
            ("VALIGN", (0, 0), (-1, -1), "BOTTOM"),
            ("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0),
            ("TOPPADDING", (0, 0), (-1, -1), 0), ("BOTTOMPADDING", (0, 0), (-1, -1), 1.5),
        ]))
        return table

    socials = {x["label"]: x["href"] for x in data["socials"]}
    story = [
        Paragraph(escape(NAME.upper()), s["name"]),
        Paragraph(escape(TITLE.upper()), s["title"]),
        Paragraph(" &bull; ".join([
            escape(LOCATION),
            link(f"tel:{data['phone'].replace(' ', '')}", data["phone"]),
            link(f"mailto:{data['email']}", data["email"]),
        ]), s["contact"]),
        Paragraph(" &bull; ".join([link(data["url"]), link(socials["LinkedIn"]), link(socials["GitHub"])]),
                  s["contact"]),
    ]

    story += heading("Professional Summary")
    story.append(Paragraph(escape(SUMMARY), s["body"]))

    story += heading("Core Technologies")
    rows = [
        [Paragraph(escape(GROUP_LABEL.get(g["label"], g["label"])), s["k"]),
         Paragraph(escape(", ".join(RENAME.get(i["name"], i["name"]) for i in g["items"])), s["v"])]
        for g in data["groups"]
    ]
    rows.append([Paragraph("Engineering", s["k"]), Paragraph(escape(ENGINEERING), s["v"])])
    skills = Table(rows, colWidths=[78, width - 78])
    skills.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0),
        ("TOPPADDING", (0, 0), (-1, -1), 0), ("BOTTOMPADDING", (0, 0), (-1, -1), gap + 0.6),
    ]))
    story.append(skills)

    story += heading("Professional Experience")
    for n, job in enumerate(data["experience"]):
        points = job["points"]
        keep = BULLETS.get(job["role"], range(len(points)))
        head = row(
            Paragraph(f'{escape(job["role"])} <font color="{GREY}">| {escape(job["company"])}</font>', s["role"]),
            Paragraph(escape(job["period"].replace(" - ", " – ")), s["when"]),
        )
        bullets = [Paragraph(escape(points[i]), s["bullet"], bulletText="•") for i in keep]
        if n:
            story.append(Spacer(1, 3))
        story.append(KeepTogether([head, *bullets[:1]]))
        story += bullets[1:]

    story += heading("Projects")
    by_id = {p["id"]: p for p in data["projects"]}
    for n, (pid, note) in enumerate(PROJECTS.items()):
        p = by_id[pid]
        tech = [RENAME.get(t, t) for t in p["technologies"] if t not in PLAIN_TECH] + PROJECT_EXTRA_TECH.get(pid, [])
        url = bare(p["link"])
        head = row(
            Paragraph(f'{escape(p["name"])} <font name="Helvetica" size="8.2" color="{GREY}">'
                      f'| {escape(", ".join(tech))}</font>', s["role"]),
            Paragraph(link(p["link"]), s["when"]),
            right_width=stringWidth(url, "Helvetica-Oblique", 8.2) + 8,
        )
        if n:
            story.append(Spacer(1, 2.5))
        story.append(KeepTogether([head, Paragraph(escape(note), s["body"])]))

    story += heading("Education")
    degree, school, years = EDUCATION
    story.append(row(
        Paragraph(f'{escape(degree)} <font color="{GREY}">| {escape(school)}</font>', s["role"]),
        Paragraph(escape(years), s["when"]),
    ))

    # The page frame pads its content by 6 pt; the margins give that back so
    # text and tables share one edge, MARGIN from the paper's.
    out = io.BytesIO()
    SimpleDocTemplate(
        out, pagesize=letter,
        leftMargin=MARGIN - 6, rightMargin=MARGIN - 6, topMargin=MARGIN - 18, bottomMargin=MARGIN - 18,
        title="Rodado-Resume-2026", author=NAME, subject=TITLE, creator="scripts/resume.py",
        keywords="Software Engineer, Laravel, FilamentPHP, React, TypeScript, Next.js, Angular, NestJS, Django, "
                 "PostgreSQL, MySQL, Healthcare Systems, ERP",
    ).build(story)
    return out.getvalue()


def main():
    data = site()
    for density in DENSITIES:
        pdf = build(data, *density)
        if len(PdfReader(io.BytesIO(pdf)).pages) == 1:
            OUT.write_bytes(pdf)
            print(f"{OUT.relative_to(ROOT)}: one page, body {density[0]} pt")
            return
    sys.exit("The resume no longer fits on one page: trim a bullet in BULLETS or a project note.")


if __name__ == "__main__":
    main()
