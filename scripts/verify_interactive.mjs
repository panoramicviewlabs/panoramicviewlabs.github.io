#!/usr/bin/env node
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const SITE = path.join(ROOT, "_site");
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jsonl": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".vtt": "text/vtt; charset=utf-8",
  ".mp4": "video/mp4",
};

function startServer() {
  const srv = http.createServer((req, res) => {
    const cleanUrl = (req.url || "/").split("?")[0].split("#")[0];
    let filePath = path.join(SITE, cleanUrl === "/" ? "index.html" : cleanUrl);
    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, "index.html");
    } else if (!fs.existsSync(filePath) && fs.existsSync(filePath + "/index.html")) {
      filePath = filePath + "/index.html";
    }
    if (!fs.existsSync(filePath)) {
      res.writeHead(404);
      res.end("Not found");
      return;
    }
    const ext = path.extname(filePath);
    res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
    fs.createReadStream(filePath).pipe(res);
  });
  return new Promise((resolve) => srv.listen(0, "127.0.0.1", () => resolve({ srv, port: srv.address().port })));
}

const { srv, port } = await startServer();
const baseUrl = `http://127.0.0.1:${port}`;
const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "pvl-ui-fuzz-"));
const chrome = spawn(CHROME, [
  "--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
  `--user-data-dir=${userDataDir}`, "--remote-debugging-port=0", "about:blank",
], { stdio: ["ignore", "pipe", "pipe"] });

try {
  const wsUrl = await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("Timed out launching Chrome CDP")), 10000);
    chrome.stderr.on("data", (chunk) => {
      const m = chunk.toString().match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (m) { clearTimeout(timer); resolve(m[1]); }
    });
  });

  const targets = await (await fetch(wsUrl.replace(/^ws:/, "http:").replace(/\/devtools\/browser\/.*/, "/json/list"))).json();
  const ws = new WebSocket((targets.find((t) => t.type === "page") || targets[0]).webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener("open", r, { once: true }));

  let seq = 0;
  const runtimeErrors = [];
  ws.addEventListener("message", (ev) => {
    const d = JSON.parse(ev.data);
    if (d.method === "Runtime.exceptionThrown") {
      runtimeErrors.push(d.params?.exceptionDetails?.text || "Runtime exception");
    }
    if (d.method === "Runtime.consoleAPICalled" && d.params?.type === "error") {
      runtimeErrors.push(d.params.args.map((a) => a.value || a.description).join(" "));
    }
  });

  const cdp = (method, params = {}) => {
    const id = ++seq;
    return new Promise((resolve, reject) => {
      const onMsg = (ev) => {
        const d = JSON.parse(ev.data);
        if (d.id === id) {
          ws.removeEventListener("message", onMsg);
          d.error ? reject(new Error(d.error.message)) : resolve(d.result);
        }
      };
      ws.addEventListener("message", onMsg);
      ws.send(JSON.stringify({ id, method, params }));
    });
  };

  await cdp("Page.enable");
  await cdp("Runtime.enable");
  await cdp("Network.enable");
  await cdp("Network.setCacheDisabled", { cacheDisabled: true });

  const evalJs = async (expression) => {
    const { result, exceptionDetails } = await cdp("Runtime.evaluate", { returnByValue: true, awaitPromise: true, expression });
    if (exceptionDetails) throw new Error(exceptionDetails.text || "JS eval error");
    return result.value;
  };

  const navAndAssertClean = async (route, actionFn) => {
    await cdp("Page.navigate", { url: `${baseUrl}${route}` });
    await new Promise((r) => setTimeout(r, 450));
    const check = await evalJs(actionFn);
    const badText = (check.text || "").match(/\b(NaN|undefined)\b/);
    if (badText) throw new Error(`${route}: rendered invalid token '${badText[0]}' -> fix: inspect numeric/string guards in page JS`);
    if (check.overflow > 0) throw new Error(`${route}: overflow=${check.overflow}px -> fix: wrap overflowing widget in min-inline-size: 0 / scroll container`);
    return check;
  };

  for (const vp of [{ name: "desktop-1440", w: 1440, h: 900, mobile: false }, { name: "mobile-390", w: 390, h: 844, mobile: true }]) {
    await cdp("Emulation.setDeviceMetricsOverride", { width: vp.w, height: vp.h, deviceScaleFactor: 1, mobile: vp.mobile });

    const viewerCheck = await navAndAssertClean("/viewer/?preset=comparison", `(() => {
      const presets = ["loadSplitLensBtn","loadShowcaseBtn","loadComparisonBtn","loadProofLabBtn","loadMixedBtn","loadMediaBtn","loadPhalanxBtn","loadCcsBtn"];
      for (const id of presets) document.getElementById(id)?.click();
      document.getElementById("cohortSelect").value = "operational";
      document.getElementById("cohortSelect").dispatchEvent(new Event("change"));
      for (const f of ["open","closed","error","all"]) {
        document.querySelector('.pair-filter-btn[data-filter="' + f + '"]')?.click();
      }
      document.getElementById("renderBtn")?.click();
      return {
        text: [document.getElementById("daylightMetric")?.textContent, document.getElementById("spectralMetric")?.textContent, document.getElementById("summaryLine")?.textContent].join(" | "),
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth
      };
    })()`);

    const mapperCheck = await navAndAssertClean("/mapper/", `(() => {
      document.getElementById("pvlGearPresetBlind")?.click();
      document.getElementById("pvlGearPresetCanary")?.click();
      document.getElementById("pvlGearResetBtn")?.click();
      document.querySelector('#pvlSystemsChecklist input[type="checkbox"]')?.click();
      return {
        text: [document.getElementById("pvlModelDiagram")?.textContent, document.getElementById("pvlArtifactCode")?.textContent].join(" ").slice(0, 600),
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth
      };
    })()`);

    const phalanxCheck = await navAndAssertClean("/phalanx/", `(() => {
      document.getElementById("pvlPhxNextBtn")?.click();
      document.getElementById("pvlPhxNextBtn")?.click();
      document.getElementById("pvlPhxPrevBtn")?.click();
      return {
        text: [document.getElementById("pvlPhxPhasePill")?.textContent, document.getElementById("pvlPhxCursorMeta")?.textContent, document.getElementById("pvlPhxHashPill")?.textContent].join(" | "),
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth
      };
    })()`);

    const phxRealCheck = await evalJs(`(async () => {
      document.getElementById("pvlPhxRealBtn")?.click();
      await new Promise((r) => setTimeout(r, 350));
      return {
        cursor: document.getElementById("pvlPhxCursorMeta")?.textContent || "",
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth
      };
    })()`);
    if (phxRealCheck.overflow > 0) throw new Error(`/phalanx/ real match overflow=${phxRealCheck.overflow}px`);

    const ccsCheck = await navAndAssertClean("/ccs/", `(() => {
      document.getElementById("pvlCcsNextBtn")?.click();
      const cues = document.querySelectorAll(".ccs-cue-btn");
      if (cues.length > 0) cues[0].click();
      document.querySelector('.ccs-tab-btn[data-tab="audit"]')?.click();
      document.querySelector('.ccs-tab-btn[data-tab="workflows"]')?.click();
      document.querySelector('.ccs-tab-btn[data-tab="diff"]')?.click();
      return {
        text: [document.getElementById("pvlCcsCursorPill")?.textContent, document.getElementById("pvlCcsStatusPill")?.textContent, document.getElementById("pvlCcsTabBody")?.textContent.slice(0, 120)].join(" | "),
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth
      };
    })()`);
    if (!ccsCheck.text.includes("HTTP_500")) throw new Error(`/ccs/ interactive cue check missing HTTP_500 state: ${ccsCheck.text}`);

    const d4Check = await navAndAssertClean("/4d-plus/", `(() => {
      document.getElementById("pvl4dNextBtn")?.click();
      const sel = document.getElementById("pvl4dPresetSelect");
      if (sel && sel.options.length > 1) { sel.selectedIndex = 1; sel.dispatchEvent(new Event("change")); }
      return {
        text: [document.getElementById("pvl4dKpiStrip")?.textContent, document.getElementById("pvl4dInspectorBody")?.textContent].join(" | "),
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth
      };
    })()`);

    const paletteCheck = await navAndAssertClean("/concepts/", `(() => {
      document.getElementById("cmdPaletteTrigger")?.click();
      const inp = document.getElementById("cmdPaletteInput");
      inp.value = "little";
      inp.dispatchEvent(new Event("input"));
      const visible = [...document.querySelectorAll("#cmdPaletteResults .cmd-item")].filter((a) => a.parentElement.style.display !== "none").length;
      document.getElementById("cmdPaletteClose")?.click();
      return {
        visible,
        closed: !document.getElementById("cmdPaletteBackdrop")?.classList.contains("is-open"),
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth
      };
    })()`);
    if (!paletteCheck.visible || !paletteCheck.closed) {
      throw new Error(`Cmd+Shift+K palette interaction failed on ${vp.name}: ${JSON.stringify(paletteCheck)}`);
    }

    const syllabusCheck = await navAndAssertClean("/syllabus/", `(() => {
      document.querySelector('[data-filter="bridges"]')?.click();
      document.querySelector('[data-filter="all"]')?.click();
      const targetBtn = document.querySelector('[data-syll-focus="m3-sampling-and-requisite-variety"]');
      targetBtn?.click();
      const inspText = document.getElementById("syll-inspector")?.textContent || "";
      const jumpBtn = document.querySelector('#syll-inspector .syll-jump');
      jumpBtn?.click();
      const jumpedText = document.getElementById("syll-inspector")?.textContent || "";
      return {
        nodes: document.querySelectorAll("#syll-graph-svg .syll-node").length,
        inspText: inspText.slice(0, 120),
        jumped: jumpedText.length > 0 && jumpedText !== inspText,
        text: [inspText, jumpedText].join(" | "),
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth
      };
    })()`);
    if (syllabusCheck.nodes < 40 || !syllabusCheck.jumped) {
      throw new Error(`/syllabus/ graph/vector interaction failed on ${vp.name}: ${JSON.stringify(syllabusCheck)}`);
    }

    const cardsCheck = await navAndAssertClean("/cards/#law-15", `(() => {
      const initialTitle = document.querySelector("#pvlStudyMount .pvl-fc-title")?.textContent || "";
      document.getElementById("pvlStudyFlipBtn")?.click();
      const flippedText = document.getElementById("pvlStudyMount")?.textContent || "";
      document.getElementById("pvlModeGridBtn")?.click();
      const gridCards = document.querySelectorAll("#pvlCardsGrid .pvl-flashcard").length;
      document.getElementById("pvlModePlayBtn")?.click();
      const mount = document.getElementById("pvlStudyMount");
      const cards = JSON.parse(document.getElementById("pvl-laws-deck-data").textContent).cards;
      for (const card of cards) {
        if (!mount.textContent.includes(card.tension) || mount.textContent.includes(card.definition)) {
          throw new Error("Invalid prompt " + card.id);
        }
        mount.querySelector('[data-game-action="reveal"]').click();
        if (!mount.textContent.includes(card.definition) ||
            mount.querySelector("a").getAttribute("href") !== card.further_reading_url) {
          throw new Error("Invalid answer or reading " + card.id);
        }
        mount.querySelector('[data-game-action="remembered"]').click();
      }
      const complete = mount.textContent.includes("94 of 94");
      document.getElementById("pvlModeStudyBtn")?.click();
      return {
        complete,
        deepLinked: initialTitle.includes("Conway"),
        flipped: flippedText.includes("How the people building it communicate.") && flippedText.includes("Further reading"),
        gridCards,
        text: flippedText.slice(0, 120),
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth
      };
    })()`);
    if (!cardsCheck.complete || !cardsCheck.deepLinked || !cardsCheck.flipped || cardsCheck.gridCards !== 94) {
      throw new Error(`/cards/ interaction failed on ${vp.name}: ${JSON.stringify(cardsCheck)}`);
    }

    console.log(`${vp.name}: viewer=[${viewerCheck.text.slice(0, 70)}...] phx=[${phalanxCheck.text}] syllabus=[nodes=${syllabusCheck.nodes}] cards=[${cardsCheck.gridCards}] paletteMatches=${paletteCheck.visible} OK`);
  }

  if (runtimeErrors.length > 0) {
    throw new Error(`Interactive runtime errors detected: ${runtimeErrors.join("; ")}`);
  }
  console.log("Interactive property & state checks passed across desktop-1440 and mobile-390 (0 errors, 0 overflow).");
  ws.close();
} finally {
  if (chrome.exitCode === null) {
    const exited = new Promise((resolve) => chrome.once("exit", resolve));
    chrome.kill("SIGKILL");
    await exited;
  }
  srv.close();
  fs.rmSync(userDataDir, { recursive: true, force: true, maxRetries: 10, retryDelay: 50 });
}
