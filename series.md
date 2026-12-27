---
layout: default
title: Blinkenlights Video Series
description: Run Season 1 walkthroughs pairing OpenTelemetry collectors, Jaeger v2 traces, PostgreSQL calibration views, Z3 proofs, and live 4D telemetry.
---

{% assign c = site.data.curriculum %}

<section class="hero">
  <p class="eyebrow">{{ c.subtitle }} · Live Telemetry Curriculum</p>
  <h1>{{ c.series_title }}</h1>
  <p class="lede">{{ c.thesis }}</p>
  <div class="cta-row">
    <a class="btn primary" href="{{ c.channel_url }}" target="_blank" rel="noopener">Channel: @just3ws-mike</a>
    <a class="btn" href="{{ '/syllabus/' | relative_url }}">8-Module Keyed Syllabus &amp; Graph</a>
    <a class="btn" href="{{ '/with-vs-without/' | relative_url }}">Start With: With vs. Without</a>
    <a class="btn" href="{{ '/viewer/?preset=comparison' | relative_url }}">Open Live Evidence Viewer</a>
  </div>
</section>

<section class="video-stage" aria-labelledby="concepts-demo-heading">
  <h2 id="concepts-demo-heading" style="margin-top:0;">Live Proof Demo: Concepts in Motion</h2>
  <p class="section-lead">Recorded directly from the live observability stack: operational vs. control cohort comparison, Z3 boundary proof checks, macOS <code>launchd</code> OTLP collector tap into Postgres views, and Groma/Graphify sensemaking.</p>
  {% include youtube_embed.html youtube_id="8f9sP3Lqa3E" poster="/assets/video/pvl-concepts-demo-poster.png" vtt="/assets/video/pvl-concepts-demo.vtt" title="Panoramic View Labs: Catching Silent HTTP 200 Drops (Live Stack Demo)" %}
  <p class="meta">Narration by Mike Hall (synthesized voice). Recorded via <code>scripts/record_concepts_demo.mjs</code> against live stack telemetry.</p>
</section>

{% for season in c.seasons %}
<h2>{{ season.name }}</h2>
<p class="section-lead">{{ season.description }}</p>

<div class="cards" style="grid-template-columns: 1fr; gap: 1.15rem;">
  {% for ep in season.episodes %}
  <article class="card" id="{{ ep.id }}">
    <div style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:0.5rem; align-items:baseline;">
      <span class="eyebrow">Episode {{ ep.episode_number }} · {{ ep.format_label }} · {{ ep.duration_target }}</span>
      {% if ep.youtube_id %}
        <span style="color:var(--ok); font-size:0.85rem; font-weight:600;">Published</span>
      {% elsif ep.local_video_16x9 %}
        <span style="color:var(--ok); font-size:0.85rem; font-weight:600;">Recorded (16:9 + 9:16)</span>
      {% else %}
        <span style="color:var(--warn); font-size:0.85rem; font-weight:600;">Runnable Lab Ready (Pre-Recording)</span>
      {% endif %}
    </div>
    <h3 style="margin-top:0.35rem;">{{ ep.title }}</h3>
    <p>{{ ep.summary }}</p>
    <p style="font-size:0.92rem;"><strong>9:16 Short Cut:</strong> {{ ep.short_title }}<br />
       <strong>Blinkenlight Signal:</strong> <code>{{ ep.intent_signal }}</code></p>
    <pre><code>{{ ep.runnable_cmd }}</code></pre>
    {% if ep.youtube_id %}
      <div style="margin:0.85rem 0;">
        {% assign ep_vtt = ep.local_video_16x9 | replace: '.mp4', '.vtt' %}
        {% include youtube_embed.html youtube_id=ep.youtube_id poster=ep.local_poster vtt=ep_vtt title=ep.title %}
        {% if ep.youtube_short_id %}
          <p class="meta" style="margin-top:0.25rem;">9:16 Short Cut: <a href="https://youtube.com/shorts/{{ ep.youtube_short_id }}" target="_blank" rel="noopener">Watch on YouTube Shorts</a> &middot; <a href="{{ ep.local_video_9x16 | replace: '.mp4', '.vtt' | relative_url }}">Short Captions (.vtt)</a></p>
        {% endif %}
      </div>
    {% endif %}
    <ul>
      {% for beat in ep.beats %}
        <li>{{ beat }}</li>
      {% endfor %}
    </ul>
    <p style="margin-bottom:0;"><a href="{{ ep.companion_url }}" target="_blank" rel="noopener">Companion artifact &amp; docs →</a></p>
  </article>
  {% endfor %}
</div>
{% endfor %}

{% if c.bonus_shorts %}
<h2>Field Shorts &amp; Live Incident Cuts</h2>
<p class="section-lead">Focused 9:16 vertical cuts connecting live system telemetry, CVE remediation discipline, and commit-anchored window diffs.</p>
<div class="cards" style="grid-template-columns: 1fr; gap: 1.15rem;">
  {% for sh in c.bonus_shorts %}
  <article class="card" id="{{ sh.id }}">
    <div style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:0.5rem; align-items:baseline;">
      <span class="eyebrow">{{ sh.format_label }} · {{ sh.duration_target }}</span>
      {% if sh.youtube_id %}
        <span style="color:var(--ok); font-size:0.85rem; font-weight:600;">Published</span>
      {% elsif sh.local_video_9x16 %}
        <span style="color:var(--ok); font-size:0.85rem; font-weight:600;">Recorded (9:16)</span>
      {% endif %}
    </div>
    <h3 style="margin-top:0.35rem;">{{ sh.title }}</h3>
    <p>{{ sh.summary }}</p>
    <p style="font-size:0.92rem;"><strong>Blinkenlight Signal:</strong> <code>{{ sh.intent_signal }}</code></p>
    <pre><code>{{ sh.runnable_cmd }}</code></pre>
    {% if sh.youtube_id %}
      <div style="margin:0.85rem 0;">
        {% assign sh_vtt = sh.local_video_9x16 | replace: '.mp4', '.vtt' %}
        {% include youtube_embed.html youtube_id=sh.youtube_id vertical=true poster=sh.local_poster vtt=sh_vtt title=sh.title %}
        {% if sh.youtube_16x9_id %}
          <p class="meta" style="margin-top:0.25rem;">16:9 Deep Dive: <a href="https://youtu.be/{{ sh.youtube_16x9_id }}" target="_blank" rel="noopener">Watch Full Walkthrough on YouTube</a></p>
        {% endif %}
      </div>
    {% endif %}
    <ul>
      {% for beat in sh.beats %}
        <li>{{ beat }}</li>
      {% endfor %}
    </ul>
  </article>
  {% endfor %}
</div>
{% endif %}
