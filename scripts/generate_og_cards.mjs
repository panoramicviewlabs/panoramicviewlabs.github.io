#!/usr/bin/env node
/**
 * Deterministically generate 1200x630 Split-Lens OG social preview cards
 * anchored in assets/images/panoramicviewlabs-avatar.png.
 */

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORTAL_ROOT = path.resolve(__dirname, "..");
const AVATAR_PATH = path.join(PORTAL_ROOT, "assets", "images", "panoramicviewlabs-avatar.png");
const CHROME = process.env.CHROME_BIN || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const CARDS = [
  {
    out: "assets/images/pvl-og-card.png",
    eyebrow: "Panoramic View Labs",
    titleTop: "Your dashboard says 100%.",
    titleAccent: "See what quietly dropped.",
    sub: "Split-lens system visibility: human workflow intent aligned 1:1 with verifiable telemetry and pre-deploy math.",
    pills: ["OpenTelemetry Native", "Zero Lock-In", "Z3 Flow Proofs"],
    readout: "pair_id 1:1 · open=0 · unsat",
  },
  {
    out: "assets/images/og-learn.png",
    eyebrow: "Learner Mastery Track",
    titleTop: "Catch one silent drop.",
    titleAccent: "Master the whole system.",
    sub: "A practical 4-step path from your browser to zero-SDK OpenTelemetry collectors, Z3 proofs, and live PostgreSQL pairs.",
    pills: ["3-Min Proof", "make proof-lab", "Zero Containers"],
    readout: "4 rungs · operational vs control",
  },
  {
    out: "assets/images/og-thesis.png",
    eyebrow: "Thesis · Why Now",
    titleTop: "Flip the inverted",
    titleAccent: "observability pyramid.",
    sub: "Zero-SDK collector entry wedge paired with local-first DuckDB triage and <2 KB AI evidence briefs.",
    pills: ["Zero-SDK Wedge", "<2 KB AI Briefs", "Z3 Before Deploy"],
    readout: "signal hygiene · local-first moat",
  },
  {
    out: "assets/images/og-livestream.png",
    eyebrow: "90-Min Masterclass & Rewatch",
    titleTop: "10 Acts. 8 Runnable",
    titleAccent: "Hands-On Chapters.",
    sub: "Step-by-step live walkthrough from scattered 2009 logs and OTel OTTL to Z3 math and Pavel agent sensemaking.",
    pills: ["make livestream", "Chapter Rewatch", "Apache-2.0 Spec"],
    readout: "Acts 0-9 · 00:00 -> 90:00",
  },
  {
    out: "assets/images/og-developers.png",
    eyebrow: "Developer & Skills Hub",
    titleTop: "Concepts first. Stdlib",
    titleAccent: "and OTel second.",
    sub: "Adopt schemas, six language adapters, Z3 invariants, or install Pavel agent skills in a single command.",
    pills: ["npx skills add", "6 Languages", "Draft 2020-12"],
    readout: "panoramicviewlabs/spec · v0.1.0",
  },
  {
    out: "assets/images/og-cards.png",
    eyebrow: "52-Card Deck · Laws in a Flash",
    titleTop: "52 Laws. Runtime",
    titleAccent: "Tells & Proofs.",
    sub: "Every engineering law compressed into a two-sided card: Front maxim and Back runtime tell, counter-move, and binary invariant.",
    pills: ["52 Cards · 5 Axes", "18-Pg Duplex PDF", "Anki TSV + Shorts"],
    readout: "panoramicviewlabs.github.io/cards/",
    flashcardPreview: true,
  },
];

function escHtml(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function buildHtml(card, avatarB64) {
  return `<!doctype html>
<html><head><meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1200px; height: 630px; overflow: hidden;
    background:
      radial-gradient(620px 520px at 79% 50%, rgba(168, 42, 99, 0.34), rgba(241, 122, 54, 0.14) 48%, transparent 72%),
      radial-gradient(540px 440px at 14% 25%, rgba(201, 138, 91, 0.18), transparent 70%),
      linear-gradient(90deg, #16141d 0%, #0d0b14 58%, #0a0810 100%);
    color: #f4efe2;
    font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", system-ui, sans-serif;
  }
  .frame {
    position: relative; width: 1200px; height: 630px; padding: 56px 64px;
    display: grid; grid-template-columns: 1.38fr 0.92fr; align-items: center; gap: 42px;
    border: 2px solid rgba(223, 193, 120, 0.28);
  }
  .meridian {
    position: absolute; left: 60%; top: 32px; bottom: 32px; width: 1px;
    background: linear-gradient(180deg, transparent, rgba(223, 193, 120, 0.32) 20%, rgba(223, 193, 120, 0.32) 80%, transparent);
  }
  .eyebrow {
    display: inline-flex; font-size: 15px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase;
    color: #dfc178; border: 1px solid rgba(223, 193, 120, 0.45); background: rgba(223, 193, 120, 0.08);
    padding: 8px 16px; border-radius: 999px; margin-bottom: 24px;
  }
  h1 { font-size: 56px; line-height: 1.07; letter-spacing: -0.025em; font-weight: 800; color: #f4efe2; margin-bottom: 22px; }
  .accent {
    display: block;
    background: linear-gradient(95deg, #f4c868 0%, #f17a36 65%, #e55f73 100%);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  }
  .sub { font-size: 23px; line-height: 1.42; color: #cfc8d8; max-width: 620px; margin-bottom: 32px; }
  .pills { display: flex; flex-wrap: wrap; gap: 12px; }
  .pill {
    font-family: ui-monospace, "SF Mono", Menlo, monospace; font-size: 16px; font-weight: 600;
    color: #f4efe2; background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(223, 193, 120, 0.35);
    padding: 10px 16px; border-radius: 10px;
  }
  .emblem-col { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 18px; }
  .emblem-ring {
    padding: 7px; border-radius: 999px;
    background: linear-gradient(135deg, #c98a5b, #dfc178 48%, #f17a36);
    box-shadow: 0 0 60px rgba(241, 122, 54, 0.28), 0 24px 64px rgba(0, 0, 0, 0.65);
  }
  .emblem { display: block; width: 316px; height: 316px; border-radius: 999px; object-fit: cover; }
  .readout-row { display: flex; align-items: center; gap: 12px; }
  .readout {
    font-family: ui-monospace, "SF Mono", Menlo, monospace; font-size: 15px; color: #dfc178;
    background: rgba(13, 11, 20, 0.85); border: 1px solid rgba(223, 193, 120, 0.35);
    padding: 8px 16px; border-radius: 999px; letter-spacing: 0.04em;
  }
  .deck-stack { position: relative; width: 410px; height: 372px; }
  .index-card {
    position: absolute; width: 372px; border-radius: 16px; padding: 17px 20px;
    border: 1.5px solid rgba(223, 193, 120, 0.55);
    box-shadow: 0 22px 48px rgba(0, 0, 0, 0.6);
  }
  .index-card.front {
    top: 4px; left: 0; background: #1d192b; transform: rotate(-1.4deg); z-index: 2;
  }
  .index-card.back {
    top: 176px; left: 32px; background: #14111e; transform: rotate(1.6deg); z-index: 1;
    border-color: rgba(241, 122, 54, 0.55);
  }
  .card-tag {
    display: flex; justify-content: space-between; align-items: center;
    font-family: ui-monospace, "SF Mono", Menlo, monospace; font-size: 12px;
    text-transform: uppercase; letter-spacing: 0.1em; color: #dfc178;
    border-bottom: 1px solid rgba(223, 193, 120, 0.25); padding-bottom: 7px; margin-bottom: 10px;
  }
  .card-tag.back-tag { color: #f59e6c; border-bottom-color: rgba(241, 122, 54, 0.3); }
  .card-title { font-size: 21px; font-weight: 800; color: #f8f4ea; margin-bottom: 6px; }
  .card-copy { font-size: 14.5px; line-height: 1.38; color: #cfc8d8; }
  .card-check {
    margin-top: 10px; font-family: ui-monospace, "SF Mono", Menlo, monospace; font-size: 12.5px;
    color: #9ce6b0; background: rgba(156, 230, 176, 0.08);
    border: 1px solid rgba(156, 230, 176, 0.32); padding: 6px 10px; border-radius: 8px;
  }
  .mini-avatar {
    width: 36px; height: 36px; flex: 0 0 auto;
    border-radius: 999px; border: 1.5px solid #dfc178; box-shadow: 0 4px 14px rgba(0, 0, 0, 0.5);
  }
</style></head>
<body><div class="frame"><div class="meridian"></div>
  <div>
    <div class="eyebrow">${escHtml(card.eyebrow)}</div>
    <h1>${escHtml(card.titleTop)} <span class="accent">${escHtml(card.titleAccent)}</span></h1>
    <p class="sub">${escHtml(card.sub)}</p>
    <div class="pills">${card.pills.map((p) => `<span class="pill">${escHtml(p)}</span>`).join("")}</div>
  </div>
  <div class="emblem-col">
    ${card.flashcardPreview ? `
    <div class="deck-stack">
      <div class="index-card front">
        <div class="card-tag"><span>FRONT · LAW #15</span><span>FLASH DECK</span></div>
        <div class="card-title">Conway's Law</div>
        <div class="card-copy">Systems copy the communication paths of the teams that build them.</div>
      </div>
      <div class="index-card back">
        <div class="card-tag back-tag"><span>BACK · CONFORMANCE</span><span>AXIS: BOUNDARY</span></div>
        <div class="card-copy">Watch cross-team handoff latency &amp; duplicate glue matching org chart splits.</div>
        <div class="card-check">gate: boundary_pair_closed == 1</div>
      </div>
    </div>
    <div class="readout-row">
      <img class="mini-avatar" src="data:image/png;base64,${avatarB64}" alt="" />
      <div class="readout">${escHtml(card.readout)}</div>
    </div>` : `
    <div class="emblem-ring"><img class="emblem" src="data:image/png;base64,${avatarB64}" alt="" /></div>
    <div class="readout">${escHtml(card.readout)}</div>`}
  </div>
</div></body></html>`;
}

const avatarB64 = fs.readFileSync(AVATAR_PATH).toString("base64");
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "pvl-og-"));
try {
  for (const card of CARDS) {
    const outFile = path.join(PORTAL_ROOT, card.out);
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    const htmlPath = path.join(tmpDir, `${path.basename(card.out, ".png")}.html`);
    fs.writeFileSync(htmlPath, buildHtml(card, avatarB64));
    const r = spawnSync(CHROME, [
      "--headless=new", "--disable-gpu", "--hide-scrollbars",
      "--force-device-scale-factor=1", "--window-size=1200,630",
      `--screenshot=${outFile}`, `file://${htmlPath}`,
    ], { stdio: "pipe" });
    if (r.status !== 0) {
      throw new Error(`Chrome failed for ${card.out}: ${r.stderr?.toString()}`);
    }
    console.log(`rendered ${card.out} (${fs.statSync(outFile).size} bytes)`);
  }
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
