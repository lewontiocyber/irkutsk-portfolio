#!/usr/bin/env python3
"""
Генератор самостоятельных коммерческих сайтов-каталогов для бизнесов.
Использование:
    python3 preview/build.py
    python3 preview/build.py --only kofeos
"""
import argparse
import html
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DATA_FILE = ROOT / "businesses.json"
TEMPLATES_DIR = ROOT / "templates"


def esc(value) -> str:
    return html.escape(str(value or ""), quote=True)


def render_business(b: dict) -> Path:
    theme = b.get("theme", "auto")
    tpl_path = TEMPLATES_DIR / f"{theme}.html"
    if not tpl_path.exists():
        raise FileNotFoundError(f"Шаблон не найден: {tpl_path}")

    tpl = tpl_path.read_text(encoding="utf-8")
    safe_json = json.dumps(b, ensure_ascii=False)

    replacements = {
        "{{NAME}}": esc(b["name"]),
        "{{SUBTITLE}}": esc(b.get("subtitle", "")),
        "{{TAGLINE}}": esc(b.get("tagline", "")),
        "{{DESCRIPTION}}": esc(b.get("description", "")),
        "{{CITY}}": esc(b.get("city", "Иркутск")),
        "{{ADDRESS}}": esc(b.get("address", "")),
        "{{ADDRESS_NOTE}}": esc(b.get("address_note", "")),
        "{{HOURS}}": esc(b.get("hours", "")),
        "{{RATING}}": esc(b.get("rating", "")),
        "{{REVIEWS_TEXT}}": esc(b.get("reviews_text", "")),
        "{{RATING_NOTE}}": esc(b.get("rating_note", "2ГИС")),
        "{{TWOGIS_URL}}": esc(b.get("twogis_url", "#")),
        "{{PHONE}}": esc(b.get("phone", "")),
        "{{PHONE_RAW}}": esc(b.get("phone_raw", "")),
        "{{TELEGRAM_URL}}": esc(b.get("telegram_url", "#")),
        "{{WHATSAPP_URL}}": esc(b.get("whatsapp_url", "#")),
        "{{BOOKING_URL}}": esc(b.get("booking_url") or f"tel:{b.get('phone_raw', '')}"),
        "{{BOOKING_LABEL}}": esc(b.get("booking_label") or "Записаться"),
        "{{HERO_IMAGE}}": esc(b.get("hero_image", "img/hero.jpg")),
        "{{STORE_DATA_JSON}}": safe_json,
    }

    out_html = tpl
    for k, v in replacements.items():
        out_html = out_html.replace(k, v)

    out_dir = ROOT / b["slug"]
    out_dir.mkdir(parents=True, exist_ok=True)
    out_file = out_dir / "index.html"
    out_file.write_text(out_html, encoding="utf-8")
    return out_file


def main():
    parser = argparse.ArgumentParser(description="Сборка самостоятельных сайтов-каталогов")
    parser.add_argument("--only", help="Собрать только один slug")
    args = parser.parse_args()

    items = json.loads(DATA_FILE.read_text(encoding="utf-8"))
    built = []
    for item in items:
        if args.only and item["slug"] != args.only:
            continue
        out_file = render_business(item)
        built.append(out_file)
        print(f"OK: {out_file.relative_to(ROOT.parent)}")

    if not built:
        raise SystemExit(f"Бизнес со slug '{args.only}' не найден в businesses.json")


if __name__ == "__main__":
    main()
