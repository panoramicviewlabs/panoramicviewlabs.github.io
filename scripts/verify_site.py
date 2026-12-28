#!/usr/bin/env python3
"""Verify built Jekyll site in _site/ for required pages, SVGs, schemas, and internal links."""

from __future__ import annotations

from html.parser import HTMLParser
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / "_site"

REQUIRED_OUTPUTS = [
    "index.html",
    "4d-plus/index.html",
    "mapper/index.html",
    "learn/index.html",
    "thesis/index.html",
    "livestream/index.html",
    "with-vs-without/index.html",
    "developers/index.html",
    "cookbook/index.html",
    "sensemaking/index.html",
    "series/index.html",
    "experiments/index.html",
    "lineage/index.html",
    "concepts/index.html",
    "syllabus/index.html",
    "cards/index.html",
    "tracks/index.html",
    "assets/audio/06-high-control-systems-always-fail.mp3",
    "assets/audio/07-the-slo-i-a.mp3",
    "assets/images/track-06-high-control-poster.png",
    "assets/images/track-07-slo-i-a-poster.png",
    "syllabus/corpus.json",
    "assets/js/panoramic-syllabus.js",
    "assets/js/panoramic-cards.js",
    "assets/downloads/laws-in-a-flash-deck.pdf",
    "system-as-machine/index.html",
    "gates-and-waits/index.html",
    "semconv/index.html",
    "viewer/index.html",
    "phalanx/index.html",
    "ccs/index.html",
    "sitemap.xml",
    "robots.txt",
    "llms.txt",
    "skills.json",
    ".well-known/skills/index.json",
    "assets/css/site.css",
    "assets/js/panoramic-ui.js",
    "assets/js/panoramic-4d.js",
    "assets/js/panoramic-mapper.js",
    "assets/js/panoramic-phalanx.js",
    "assets/js/panoramic-ccs.js",
    "assets/data/phalanx-real-match.jsonl",
    "assets/data/ccs-oracle-2025-12.jsonl",
    "assets/data/ccs-recovery-bundle.json",
    "assets/diagrams/ccs-recovery-map.svg",
    "assets/images/pvl-og-card.png",
    "assets/images/og-cards.png",
    "assets/images/og-learn.png",
    "assets/images/og-thesis.png",
    "assets/images/og-livestream.png",
    "assets/images/og-developers.png",
    "assets/video/episodes-manifest.json",
    "assets/video/pvl-concepts-demo-poster.png",
    "assets/video/ep-01-poster.png",
    "assets/video/ep-02-poster.png",
    "assets/video/short-ruby2shell-commit-diff-poster.png",
    "assets/video/short-4d-mapper-gear-sampling-poster.png",
    "assets/video/phalanx-duel-layer-telemetry-poster.png",
    "assets/video/short-phalanx-duel-board-derived-poster.png",
    "assets/video/pvl-concepts-demo.vtt",
    "assets/video/ep-01-4d-plus-perspective.vtt",
    "assets/video/ep-01-4d-plus-perspective-short.vtt",
    "assets/video/ep-02-silent-drop-16x9.vtt",
    "assets/video/ep-02-silent-drop-short.vtt",
    "assets/video/short-ruby2shell-commit-diff.vtt",
    "assets/video/short-4d-mapper-gear-sampling.vtt",
    "assets/video/phalanx-duel-layer-telemetry-16x9.vtt",
    "assets/video/short-phalanx-duel-board-derived-9x16.vtt",
    "assets/diagrams/agent-role-lift-and-tensions.svg",
    "assets/diagrams/evidence-gated-work-loop.svg",
    "assets/diagrams/otel-circulation-topologies.svg",
    "assets/diagrams/roadmap-dag.svg",
    "assets/diagrams/with-vs-without.svg",
    "schemas/panoramic.event.v1.schema.json",
    "schemas/panoramic.mapping.v1.schema.json",
    "schemas/panoramic.slo.v1.schema.json",
]


class LinkParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.refs: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        for k, v in attrs:
            if k in ("href", "src") and v:
                self.refs.append(v)


def resolve_local_ref(ref: str) -> Path | None:
    if ref.startswith(("http://", "https://", "mailto:", "#", "data:")):
        return None
    clean = ref.split("#", 1)[0].split("?", 1)[0]
    if not clean:
        return None
    rel = clean.lstrip("/")
    candidate = SITE / rel
    if candidate.is_dir():
        return candidate / "index.html"
    if not candidate.exists() and (SITE / rel / "index.html").is_file():
        return SITE / rel / "index.html"
    return candidate


def main() -> int:
    if not SITE.is_dir():
        print(f"FAIL: built site missing at {SITE}", file=sys.stderr)
        return 1

    errors: list[str] = []
    for req in REQUIRED_OUTPUTS:
        if not (SITE / req).is_file():
            errors.append(f"missing built output: {req}")

    for html in sorted(SITE.rglob("*.html")):
        text = html.read_text(encoding="utf-8", errors="replace")
        for blocked in (
            "google-analytics.com",
            "googletagmanager.com",
            "connect.facebook.net",
            "doubleclick.net",
            "hotjar.com",
            "mixpanel.com",
            "segment.com",
            "amplitude.com",
            "plausible.io",
            "document.cookie",
            "/Users/mike/",
        ):
            if blocked in text:
                errors.append(f"{html.relative_to(SITE)}: blocked tracker or local-path string '{blocked}'")
        parser = LinkParser()
        parser.feed(text)
        for ref in parser.refs:
            target = resolve_local_ref(ref)
            if target is not None and not target.exists():
                errors.append(f"{html.relative_to(SITE)}: broken local ref '{ref}' -> {target}")

        rel_html = str(html.relative_to(SITE))
        if "<video" in text and 'kind="captions"' not in text:
            errors.append(
                f"{rel_html}: <video> missing <track kind=\"captions\"> -> "
                "fix: add WebVTT captions track under assets/video/ and embed <track kind=\"captions\" ...>"
            )
        if 'id="cmdPaletteBackdrop"' not in text:
            errors.append(
                f"{rel_html}: missing Cmd+Shift+K command palette markup -> "
                "fix: ensure _layouts/default.html includes command-palette.html"
            )
        if rel_html != "index.html" and ('class="pvl-breadcrumb"' not in text or 'class="pvl-onward"' not in text):
            errors.append(
                f"{rel_html}: missing top breadcrumb or bottom onward navigation landmark -> "
                "fix: verify page uses default layout and registers its URL in _data/page_graph.yml"
            )

    corpus_file = SITE / "syllabus/corpus.json"
    if corpus_file.is_file():
        import json

        corpus = json.loads(corpus_file.read_text(encoding="utf-8"))
        c_keys = {c["id"] for c in corpus.get("concepts", [])}
        cit_keys = {c["id"] for c in corpus.get("citations", [])}
        prf_keys = {p["id"] for p in corpus.get("proofs", [])}
        mod_keys = {m["id"] for m in corpus.get("modules", [])}
        for m in corpus.get("modules", []):
            for ck in m.get("concept_keys", []):
                if ck not in c_keys:
                    errors.append(f"syllabus/corpus.json: unknown concept_key '{ck}' in {m['id']}")
            for ctk in m.get("citation_keys", []):
                if ctk not in cit_keys:
                    errors.append(f"syllabus/corpus.json: unknown citation_key '{ctk}' in {m['id']}")
            for pk in m.get("proof_keys", []):
                if pk not in prf_keys:
                    errors.append(f"syllabus/corpus.json: unknown proof_key '{pk}' in {m['id']}")
            for pre in m.get("prerequisites", []) + m.get("unlocks", []):
                if pre not in mod_keys:
                    errors.append(f"syllabus/corpus.json: unknown module ref '{pre}' in {m['id']}")
        for e in corpus.get("edges", []):
            if e["source"] not in c_keys or e["target"] not in c_keys:
                errors.append(f"syllabus/corpus.json: broken edge {e}")

    cards_file = SITE / "cards/index.html"
    if cards_file.is_file():
        import json
        import re

        cards_html = cards_file.read_text(encoding="utf-8")
        m = re.search(r'<script type="application/json" id="pvl-laws-deck-data">\s*(.*?)\s*</script>', cards_html, re.S)
        if not m:
            errors.append("cards/index.html: missing embedded #pvl-laws-deck-data JSON")
        else:
            deck = json.loads(m.group(1))
            deck_cards = deck.get("cards", [])
            if len(deck_cards) != 94:
                errors.append(f"cards/index.html: expected 94 cards, found {len(deck_cards)}")
            for card in deck_cards:
                cid = card.get("id", "unknown")
                surl = card.get("syllabus_url", "")
                target = resolve_local_ref(surl)
                if target is None or not target.exists():
                    errors.append(f"cards/index.html ({cid}): broken syllabus_url '{surl}' -> {target}")
                for key, val in card.items():
                    joined = " ".join(val) if isinstance(val, list) else str(val or "")
                    if "`" in joined or "\u2014" in joined or " -- " in joined:
                        errors.append(f"cards/index.html ({cid}.{key}): disallowed markdown/em-dash token in card prose")

    if errors:
        for e in errors:
            print(f"FAIL: {e}", file=sys.stderr)
        return 1

    html_count = len(list(SITE.rglob("*.html")))
    print(f"Site verification passed ({html_count} HTML files, 0 broken local links).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
