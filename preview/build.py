#!/usr/bin/env python3
"""
Генератор самостоятельных превью-сайтов для бизнесов.
Использование:
    python3 preview/build.py
    python3 preview/build.py --only autobox38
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

    booking_url = b.get("booking_url") or ""
    booking_label = b.get("booking_label") or "Онлайн-запись"
    tg_url = b.get("telegram_url") or ""
    wa_url = b.get("whatsapp_url") or ""
    phone_raw = b.get("phone_raw") or ""

    if booking_url:
        topbar_href = booking_url
        topbar_attr = 'target="_blank" rel="noopener"'
        topbar_label = booking_label
    else:
        topbar_href = f"tel:{phone_raw}"
        topbar_attr = ""
        topbar_label = "Позвонить"

    # Hero secondary link (single crisp text link, no button clutter)
    if tg_url:
        hero_secondary = f'<a class="text-link link-subtle link-ink" href="{esc(tg_url)}" target="_blank" rel="noopener">Telegram →</a>'
    elif wa_url:
        hero_secondary = f'<a class="text-link link-subtle link-ink" href="{esc(wa_url)}" target="_blank" rel="noopener">WhatsApp →</a>'
    else:
        hero_secondary = ""

    contact_text_links = []
    coffee_contact_links = []
    if tg_url:
        contact_text_links.append(f'<a class="text-link" href="{esc(tg_url)}" target="_blank" rel="noopener">Telegram →</a>')
        coffee_contact_links.append(f'<a class="find-link" href="{esc(tg_url)}" target="_blank" rel="noopener">Telegram</a>')
    if wa_url:
        contact_text_links.append(f'<a class="text-link" href="{esc(wa_url)}" target="_blank" rel="noopener">WhatsApp →</a>')
        coffee_contact_links.append(f'<a class="find-link" href="{esc(wa_url)}" target="_blank" rel="noopener">WhatsApp</a>')

    # Shared tabs
    tabs_html = []
    auto_tables_html = []
    beauty_menu_html = []
    coffee_columns_html = []

    for idx, cat in enumerate(b.get("categories", [])):
        cid = esc(cat["id"])
        active = " active" if idx == 0 else ""
        tabs_html.append(f'<button class="tab-btn{active}" type="button" data-tab="{cid}" role="tab">{esc(cat["title"])}</button>')

        # 1. Auto numbered architectural rows
        rows = []
        for i2, it in enumerate(cat.get("items", []), start=1):
            num = f"{i2:02d}"
            rows.append(
                f'<div class="svc-row">'
                f'<div class="svc-idx">{num}</div>'
                f'<div><div class="svc-name">{esc(it["name"])}</div><div class="svc-desc">{esc(it.get("desc", ""))}</div></div>'
                f'<div class="svc-price">{esc(it.get("price", ""))}</div>'
                f'</div>'
            )
        disp = "block" if idx == 0 else "none"
        auto_tables_html.append(f'<div class="svc-table service-panel" data-panel="{cid}" style="display:{disp};">' + "\n".join(rows) + "</div>")

        # 2. Beauty editorial salon menu
        b_items = []
        for it in cat.get("items", []):
            b_items.append(
                f'<div class="menu-item">'
                f'<div><div class="menu-name">{esc(it["name"])}</div><div class="menu-desc">{esc(it.get("desc", ""))}</div></div>'
                f'<div class="menu-right">{esc(it.get("price", ""))}</div>'
                f'</div>'
            )
        b_disp = "grid" if idx == 0 else "none"
        beauty_menu_html.append(f'<div class="menu-list service-panel" data-panel="{cid}" style="display:{b_disp};">' + "\n".join(b_items) + "</div>")

        # 3. Coffee two-column bistro menu board
        c_items = []
        for it in cat.get("items", []):
            c_items.append(
                f'<div class="bistro-item">'
                f'<div class="bistro-line"><span class="bistro-name">{esc(it["name"])}</span><span class="bistro-dots"></span><span class="bistro-price">{esc(it.get("price", ""))}</span></div>'
                f'<p class="bistro-desc">{esc(it.get("desc", ""))}</p>'
                f'</div>'
            )
        coffee_columns_html.append(
            f'<div><div class="menu-col-title">{esc(cat["title"])}</div>' + "\n".join(c_items) + "</div>"
        )

    gallery = b.get("gallery", [])
    hero_img = b.get("hero_image", "img/hero.jpg")

    # Auto gallery mosaic (5 photos: 1 large feature + 4 grid)
    auto_gal_items = [g for g in gallery if g["src"] != hero_img][:5]
    auto_gallery_html = "\n        ".join(
        f'<figure class="g-cell"><img src="{esc(g["src"])}" alt="{esc(g.get("alt", b["name"]))}" loading="lazy"></figure>'
        for g in auto_gal_items
    )

    # Beauty staggered editorial gallery (4 shots)
    beauty_gallery_html = "\n          ".join(
        f'<figure class="ed-shot"><img src="{esc(g["src"])}" alt="{esc(g.get("alt", b["name"]))}" loading="lazy"></figure>'
        for g in gallery[:4]
    )

    # Coffee hero triptych (hero + first 2 gallery photos) and lower strip (remaining 4)
    tri_list = [{"src": hero_img, "alt": f'{b["name"]} — интерьер'}] + gallery[:2]
    coffee_triptych_html = "\n          ".join(
        f'<figure class="tri-shot"><img src="{esc(g["src"])}" alt="{esc(g.get("alt", b["name"]))}"></figure>'
        for g in tri_list
    )
    coffee_strip_html = "\n          ".join(
        f'<figure class="strip-shot"><img src="{esc(g["src"])}" alt="{esc(g.get("alt", b["name"]))}" loading="lazy"></figure>'
        for g in gallery[2:6]
    )

    addr_note_inline = f' · {esc(b["address_note"])}' if b.get("address_note") else ""
    phone_extra_inline = f'<br><span style="color:var(--muted);font-size:0.84rem;">{esc(b["phone_extra"])}</span>' if b.get("phone_extra") else ""
    payment_text = " · ".join(esc(p) for p in b.get("payment_methods", []))

    replacements = {
        "{{NAME}}": esc(b["name"]),
        "{{SUBTITLE}}": esc(b.get("subtitle", "")),
        "{{TAGLINE}}": esc(b.get("tagline", "")),
        "{{DESCRIPTION}}": esc(b.get("description", "")),
        "{{CITY}}": esc(b.get("city", "Иркутск")),
        "{{ADDRESS}}": esc(b.get("address", "")),
        "{{ADDRESS_NOTE_INLINE}}": addr_note_inline,
        "{{HOURS}}": esc(b.get("hours", "")),
        "{{RATING}}": esc(b.get("rating", "")),
        "{{REVIEWS_TEXT}}": esc(b.get("reviews_text", f'{b.get("reviews_count", "")} оценок')),
        "{{RATING_NOTE}}": esc(b.get("rating_note", "2ГИС")),
        "{{TWOGIS_URL}}": esc(b.get("twogis_url", "#")),
        "{{PHONE}}": esc(b.get("phone", "")),
        "{{PHONE_RAW}}": esc(b.get("phone_raw", "")),
        "{{PHONE_EXTRA_INLINE}}": phone_extra_inline,
        "{{HERO_IMAGE}}": esc(hero_img),
        "{{MENU_TITLE}}": esc(b.get("menu_title", "Услуги")),
        "{{MENU_SUBTITLE}}": esc(b.get("menu_subtitle", "")),
        "{{CATEGORY_TABS_HTML}}": "\n          ".join(tabs_html),
        "{{AUTO_SERVICE_TABLES_HTML}}": "\n          ".join(auto_tables_html),
        "{{AUTO_GALLERY_HTML}}": auto_gallery_html,
        "{{BEAUTY_MENU_HTML}}": "\n          ".join(beauty_menu_html),
        "{{BEAUTY_GALLERY_HTML}}": beauty_gallery_html,
        "{{COFFEE_TRIPTYCH_HTML}}": coffee_triptych_html,
        "{{COFFEE_MENU_COLUMNS_HTML}}": "\n            ".join(coffee_columns_html),
        "{{COFFEE_STRIP_HTML}}": coffee_strip_html,
        "{{PAYMENT_TEXT}}": payment_text,
        "{{HERO_SECONDARY_LINK}}": hero_secondary,
        "{{CONTACT_TEXT_LINKS}}": "\n              ".join(contact_text_links),
        "{{COFFEE_CONTACT_LINKS}}": "\n              ".join(coffee_contact_links),
        "{{TOPBAR_CTA_HREF}}": esc(topbar_href),
        "{{TOPBAR_CTA_ATTR}}": topbar_attr,
        "{{TOPBAR_CTA_LABEL}}": esc(topbar_label),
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
    parser = argparse.ArgumentParser(description="Сборка самостоятельных превью-сайтов")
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
