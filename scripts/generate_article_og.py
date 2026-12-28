#!/usr/bin/env python3
"""Generate a social Open Graph thumbnail from an article Markdown file."""

from __future__ import annotations

import argparse
import html
import json
import re
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
BASE_URL = "https://marciomendes-cmd.github.io"
WIDTH, HEIGHT = 1200, 630
GREEN = (0, 255, 65)
DARK = (13, 2, 8)
CYAN = (0, 255, 255)
PURPLE = (255, 0, 255)
YELLOW = (255, 255, 0)
MUTED = (120, 220, 145)


def read_article(path: Path) -> tuple[dict, str]:
    raw = path.read_text(encoding="utf-8")
    if not raw.startswith("---"):
        return {}, raw
    parts = raw.split("---", 2)
    if len(parts) < 3:
        return {}, raw
    metadata = {}
    for line in parts[1].strip().splitlines():
        if ":" not in line:
            continue
        key, value = line.split(":", 1)
        key, value = key.strip(), value.strip()
        if key == "tags":
            metadata[key] = json.loads(value)
        else:
            metadata[key] = value.strip('"')
    return metadata, parts[2]


def load_font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    name = "DejaVuSansMono-Bold.ttf" if bold else "DejaVuSansMono.ttf"
    path = Path("/usr/share/fonts/truetype/dejavu") / name
    if path.exists():
        return ImageFont.truetype(str(path), size)
    return ImageFont.load_default()


def wrap_text(draw: ImageDraw.ImageDraw, text: str, font, max_width: int, max_lines: int) -> list[str]:
    words = text.split()
    lines: list[str] = []
    current = ""
    for word in words:
        candidate = f"{current} {word}".strip()
        if not current or draw.textlength(candidate, font=font) <= max_width:
            current = candidate
        else:
            lines.append(current)
            current = word
    if current:
        lines.append(current)
    if len(lines) > max_lines:
        lines = lines[:max_lines]
        last = lines[-1]
        while last and draw.textlength(last + "…", font=font) > max_width:
            last = last[:-1]
        lines[-1] = last.rstrip() + "…"
    return lines


def upsert_meta(page: str, key: str, content: str, attribute: str = "property") -> str:
    pattern = rf'<meta\s+(?:property|name)="{re.escape(key)}"\s+content="[^"]*"\s*/?>'
    tag = f'<meta {attribute}="{key}" content="{html.escape(content, quote=True)}">'
    if re.search(pattern, page):
        return re.sub(pattern, tag, page, count=1)
    return page.replace("</head>", f"  {tag}\n</head>")


def generate(markdown_path: Path, output_path: Path) -> None:
    metadata, _ = read_article(markdown_path)
    slug = metadata.get("slug", markdown_path.stem)
    title = metadata.get("title", markdown_path.stem)
    description = metadata.get("description", "Security research by Marcio Mendes.")
    tags = metadata.get("tags", [])

    image = Image.new("RGB", (WIDTH, HEIGHT), DARK)
    draw = ImageDraw.Draw(image)
    for x in range(0, WIDTH, 50):
        draw.line((x, 0, x, HEIGHT), fill=(0, 25, 10), width=1)
    for y in range(0, HEIGHT, 50):
        draw.line((0, y, WIDTH, y), fill=(0, 25, 10), width=1)

    draw.rounded_rectangle((24, 24, WIDTH - 24, HEIGHT - 24), radius=8, outline=GREEN, width=2)
    draw.rectangle((25, 25, WIDTH - 25, 76), fill=(0, 40, 10))
    for x, color in ((48, (255, 0, 64)), (76, YELLOW), (104, GREEN)):
        draw.ellipse((x - 8, 42, x + 8, 58), fill=color)
    draw.text((132, 39), f"article@read:~/{slug}", font=load_font(18), fill=GREEN)
    draw.text((60, 105), "MODULE_05: SECURITY RESEARCH", font=load_font(18), fill=PURPLE)

    title_font = load_font(36, bold=True)
    title_lines = wrap_text(draw, title, title_font, 1080, 4)
    y = 145
    for line in title_lines:
        draw.text((60, y), line, font=title_font, fill=GREEN)
        y += 44

    y += 18
    body_font = load_font(21)
    for line in wrap_text(draw, description, body_font, 1060, 3):
        draw.text((60, y), line, font=body_font, fill=MUTED)
        y += 29

    draw.line((60, 548, WIDTH - 60, 548), fill=(0, 120, 45), width=1)
    tag_text = "  ·  ".join(tags[:3]) if tags else "SECURITY RESEARCH"
    draw.text((60, 570), tag_text, font=load_font(16), fill=CYAN)
    draw.text((930, 570), "MARCIO MENDES", font=load_font(16, bold=True), fill=GREEN)

    output_path.parent.mkdir(parents=True, exist_ok=True)
    image.save(output_path, "PNG", optimize=True)

    page_path = output_path.parent / "index.html"
    if page_path.exists():
        page = page_path.read_text(encoding="utf-8")
        image_url = f"{BASE_URL}/artigos/{slug}/og-image.png"
        for key, value, attribute in (
            ("og:image", image_url, "property"),
            ("og:image:secure_url", image_url, "property"),
            ("og:image:type", "image/png", "property"),
            ("og:image:width", "1200", "property"),
            ("og:image:height", "630", "property"),
            ("og:image:alt", title, "property"),
            ("twitter:card", "summary_large_image", "name"),
            ("twitter:image", image_url, "name"),
            ("twitter:image:alt", title, "name"),
        ):
            page = upsert_meta(page, key, value, attribute)
        page_path.write_text(page, encoding="utf-8")

    print(f"Generated {output_path}")
    if page_path.exists():
        print(f"Updated {page_path}")


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("markdown", type=Path, help="Article Markdown with YAML frontmatter")
    parser.add_argument("--output", type=Path, help="Optional PNG output path")
    args = parser.parse_args()
    source = args.markdown.resolve()
    metadata, _ = read_article(source)
    slug = metadata.get("slug", source.stem)
    output = args.output or ROOT / "public" / "artigos" / slug / "og-image.png"
    generate(source, output.resolve())


if __name__ == "__main__":
    main()
