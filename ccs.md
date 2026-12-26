---
layout: default
title: "Chicago Code Camp (just3ws/ccs): Cold-Repo Archaeology"
description: "Interactive walkthrough of recovering embedded workflows, runtime shadow paths, HAML 500 crashes, and modernization seams from a decade-old Rails 3 codebase."
---

{% include view_nav.html %}

<section class="hero">
  <p class="eyebrow">Cold-System Archaeology · POSIWID Case Study</p>
  <h1>Chicago Code Camp <span class="headline-ember">Recovery &amp; Runtime Proof</span></h1>
  <p class="lede">
    What happens when you aim Panoramic View Labs at an unmapped Rails 3 / Ruby 1.9.3 application (<code>just3ws/ccs</code>) that sat dormant for a decade? Walk step-by-step from AST blind spots and commented specs to real oracle request traces, two hidden HAML <code>HTTP 500</code> crashes, and a verified modernization map.
  </p>
  <div class="cta-row">
    <a class="btn primary" href="#ccsVisualizer">Launch Interactive Debugger</a>
    <a class="btn" href="{{ '/viewer/?preset=ccs&amp;cohort=control' | relative_url }}">Open 212 Events in Viewer</a>
    <a class="btn" href="#ccsRecoveryMap">Jump to Architecture Map</a>
    <a class="btn" href="https://github.com/just3ws/ccs/blob/main/docs/observability/panoramic-sensemaking-report.md" target="_blank" rel="noopener">Sensemaking Report in Repo</a>
  </div>
</section>

<div id="ccsVisualizer"></div>

<section id="ccsRecoveryMap" aria-labelledby="ccs-diagram-heading">
  <h2 id="ccs-diagram-heading">Recovered Architecture &amp; Broken Seams Map</h2>
  <p class="section-lead">Compiled from <code>just3ws/ccs</code> D2 topology: public CFP &amp; CMS ingresses on top, CanCan &amp; ActiveAdmin boundaries in the middle, and broken <code>#accept</code> / <code>#reject</code> / <code>#imports</code> seams feeding the 4-step Rails 8 recovery sequence.</p>
  <div class="diagram-frame">
    <img src="{{ '/assets/diagrams/ccs-recovery-map.svg' | relative_url }}" alt="Chicago Code Camp recovered architecture diagram showing Public and Admin ingresses, CanCan Gate, ActiveAdmin backoffice, dead CSV ImportsController seam, ruby-debug and raise TODO promotion crashes, HAML 500 errors, and 86 Feature.ok? layout lookups." />
  </div>
</section>

<section aria-labelledby="ccs-lessons-heading">
  <h2 id="ccs-lessons-heading">What This Recovery Taught Us About Cold Systems</h2>
  <div class="cards cols-2">
    <article class="card">
      <p class="card-tag">Why AST Alone Lies</p>
      <h3>169 Skipped Templates &amp; 72 Zero-Symbol Ruby Files</h3>
      <p>Static AST parsing extracted <code>933</code> Ruby nodes yet skipped all <code>.haml</code> views and <code>.feature</code> files and emitted zero symbols for <code>config/routes.rb</code> and <code>app/admin/*.rb</code>. Both runtime <code>500</code> crashes and the real organizer admin workflow lived inside those blind spots.</p>
    </article>
    <article class="card">
      <p class="card-tag">The Purpose of a System Is What It Does</p>
      <h3>Turning Oracle Logs + Idioms Into Deterministic Runners</h3>
      <p>The findings from this audit fed straight back into <code>panoramic-go</code> Wave 9: <code>panoramic log-project</code> now turns legacy Rails logs into <code>panoramic.event.v1</code> streams, <code>panoramic diff</code> pins <code>code_location</code> crash hotspots, and <code>panoramic audit</code> flags chained bang mutators and commented tests automatically.</p>
    </article>
  </div>
</section>

<script type="module">
  import { mountCcsVisualizer } from "{{ '/assets/js/panoramic-ccs.js' | relative_url }}";
  mountCcsVisualizer(document.getElementById("ccsVisualizer"), {
    bundleUrl: "{{ '/assets/data/ccs-recovery-bundle.json' | relative_url }}",
    eventsUrl: "{{ '/assets/data/ccs-oracle-2025-12.jsonl' | relative_url }}",
    viewerPresetUrl: "{{ '/viewer/?preset=ccs&cohort=control' | relative_url }}"
  });
</script>
