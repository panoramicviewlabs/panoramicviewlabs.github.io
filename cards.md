---
layout: default
title: "Engineering Concepts in a Flash (94-Card Deck)"
description: "An interactive, printable 94-card deck of concise engineering definitions, context, scope notes, and further reading."
image: /assets/images/og-cards.png
image_alt: "Engineering Concepts in a Flash: 94 two-sided study cards with definitions, context, scope notes, and further reading."
---

{% assign deck = site.data.laws_deck %}

<section class="hero">
  <p class="eyebrow">Flash Card Deck &middot; {{ deck.cards.size }} Cards Across 5 Axes</p>
  <h1>Engineering Concepts in a Flash</h1>
  <p class="lede">
    Answer one question, then flip for a short answer, an example, and further reading. Related cards sit together. Card numbers stay fixed so you can share them.
  </p>
  <div class="cta-row">
    <a class="btn primary" href="{{ deck.pdf_url | relative_url }}" download>Download Duplex Printable PDF ({{ deck.cards.size }} Cards)</a>
    <button type="button" class="btn" id="pvlExportAnkiBtn">Export Anki / Quizlet TSV</button>
    <a class="btn" href="{{ '/tracks/' | relative_url }}">Laws Audio Tracks</a>
    <a class="btn" href="{{ '/syllabus/' | relative_url }}">8-Module Keyed Syllabus</a>
    <a class="btn" href="{{ '/concepts/' | relative_url }}">41 Clustered Concepts</a>
  </div>
</section>

<section class="pvl-cards-studio" aria-labelledby="pvl-study-heading">
  <div class="pvl-cards-toolbar">
    <div class="pvl-cards-toolbar-left">
      <h2 id="pvl-study-heading" style="margin:0; font-size:1.15rem;">Study &amp; Browse Deck</h2>
      <span id="pvlCardsCount" class="pvl-cards-pill">{{ deck.cards.size }} of {{ deck.cards.size }} cards</span>
    </div>
    <div class="pvl-cards-controls">
      <label class="pvl-sr-only" for="pvlCardsSearch">Filter cards by keyword</label>
      <input type="search" id="pvlCardsSearch" class="pvl-cards-search" placeholder="Search Conway, Nyquist, idempotent, timeout..." autocomplete="off" />
      <div class="pvl-mode-toggle" role="group" aria-label="Deck view mode">
        <button type="button" class="syll-btn active" id="pvlModeStudyBtn" aria-pressed="true">Study Card</button>
        <button type="button" class="syll-btn" id="pvlModePlayBtn" aria-pressed="false">Quick Play</button>
        <button type="button" class="syll-btn" id="pvlModeGridBtn" aria-pressed="false">All cards</button>
      </div>
    </div>
  </div>

  <div class="pvl-axis-filters" role="group" aria-label="Filter cards by conceptual axis">
    <button type="button" class="syll-btn active" data-axis="all">All ({{ deck.cards.size }})</button>
    {% for ax in deck.axes %}
    <button type="button" class="syll-btn" data-axis="{{ ax.id }}">{{ ax.suit }} &middot; {{ ax.label }}</button>
    {% endfor %}
  </div>

  <div id="pvlStudyStage" class="pvl-study-stage">
    <div id="pvlStudyMount" class="pvl-study-mount"></div>
    <div class="pvl-study-nav">
      <button type="button" class="btn" id="pvlStudyPrevBtn">Prev (&larr;)</button>
      <button type="button" class="btn primary" id="pvlStudyFlipBtn">Flip Card (Space)</button>
      <button type="button" class="btn" id="pvlStudyShuffleBtn">Shuffle</button>
      <button type="button" class="btn" id="pvlStudyNextBtn">Next (&rarr;)</button>
    </div>
    <p id="pvlStudyPosition" class="pvl-study-pos" aria-live="polite"></p>
  </div>

  <p class="meta">In Quick Play, recall the idea, reveal the answer, then mark whether you remembered it. Reading and video links appear after each answer.</p>

  <div id="pvlCardsGrid" class="pvl-cards-grid" hidden></div>

  <p class="meta" style="margin-top:1.5rem;">
    Format inspired by <a href="https://agileinaflash.blogspot.com/" target="_blank" rel="noopener"><em>Agile in a Flash</em></a> by <a href="https://www.langrsoft.com/2009/02/04/agile-in-a-flash/" target="_blank" rel="noopener">Jeff Langr</a> and <a href="https://agileotter.dev/posts/2011-01-20-agile-in-flash.html" target="_blank" rel="noopener">Tim Ottinger</a>. Get the original deck at <a href="https://pragprog.com/titles/olag/agile-in-a-flash/" target="_blank" rel="noopener">The Pragmatic Bookshelf</a>, <a href="https://bookshop.org/a/2696/9781934356715" target="_blank" rel="noopener">Bookshop.org</a>, or <a href="https://www.amazon.com/Agile-Flash-Speed-Learning-Software-Development/dp/1934356719" target="_blank" rel="noopener">Amazon</a>.
  </p>
</section>

<script type="application/json" id="pvl-laws-deck-data">
{{ deck | jsonify }}
</script>
<script src="{{ '/assets/js/panoramic-cards.js' | relative_url }}" defer></script>
