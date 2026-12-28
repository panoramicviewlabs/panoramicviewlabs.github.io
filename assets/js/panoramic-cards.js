(function () {
  "use strict";

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function init() {
    var dataEl = document.getElementById("pvl-laws-deck-data");
    var studyMount = document.getElementById("pvlStudyMount");
    var studyStage = document.getElementById("pvlStudyStage");
    var gridMount = document.getElementById("pvlCardsGrid");
    if (!dataEl || !studyMount || !studyStage || !gridMount) return;

    var deck;
    try {
      deck = JSON.parse(dataEl.textContent);
    } catch (e) {
      studyMount.innerHTML = "<p>Could not parse laws deck JSON.</p>";
      return;
    }

    var allCards = Array.isArray(deck.cards) ? deck.cards.slice() : [];
    var axesById = {};
    (deck.axes || []).forEach(function (ax) {
      axesById[ax.id] = ax;
    });

    var state = {
      axis: "all",
      query: "",
      mode: "study",
      order: allCards.map(function (_, idx) { return idx; }),
      cursor: 0,
      flippedStudy: false,
      flippedGrid: {},
      playRevealed: false,
      playScore: 0,
      playAnswered: 0,
    };

    var countEl = document.getElementById("pvlCardsCount");
    var searchEl = document.getElementById("pvlCardsSearch");
    var studyBtn = document.getElementById("pvlModeStudyBtn");
    var playBtn = document.getElementById("pvlModePlayBtn");
    var gridBtn = document.getElementById("pvlModeGridBtn");
    var prevBtn = document.getElementById("pvlStudyPrevBtn");
    var nextBtn = document.getElementById("pvlStudyNextBtn");
    var flipBtn = document.getElementById("pvlStudyFlipBtn");
    var shuffleBtn = document.getElementById("pvlStudyShuffleBtn");
    var posEl = document.getElementById("pvlStudyPosition");
    var exportBtn = document.getElementById("pvlExportAnkiBtn");

    function filteredCards() {
      var q = state.query.trim().toLowerCase();
      return state.order
        .map(function (i) { return allCards[i]; })
        .filter(function (c) {
          if (state.axis !== "all" && c.axis !== state.axis) return false;
          if (!q) return true;
          var haystack = [
            c.title,
            c.attribution,
            c.definition,
            c.context,
            c.scope_note,
            c.tension,
            c.kind,
            c.trap,
            c.concept_id || "",
            (c.tells || []).join(" "),
          ]
            .join(" ")
            .toLowerCase();
          return haystack.indexOf(q) !== -1;
        });
    }

    function answer(card) {
      return '<p class="pvl-fc-maxim">' + esc(card.definition) + '</p>' +
        '<details><summary>Example and scope · ' + esc(card.kind) + '</summary><p>' +
        esc(card.context) + '</p><p>' + esc(card.scope_note) + '</p></details>';
    }

    function resources(card) {
      return '<a class="pvl-card-link" href="' + esc(card.further_reading_url) +
        '" target="_blank" rel="noopener">Further reading · ' + esc(card.attribution) + '</a>' +
        (card.video_url ? ' · <a href="' + esc(card.video_url) + '" target="_blank" rel="noopener">Related short</a>' : '');
    }

    function cardMarkup(card, isFlipped, isSingleStudy) {
      var ax = axesById[card.axis] || { suit: "CARD", label: card.axis, color: "#7fb4ca" };
      var linksHtml = resources(card) +
        ' &middot; <a class="pvl-card-link" href="#' + esc(card.id) + '">Permalink</a>';

      var frontBody =
        '<div class="pvl-fc-face pvl-fc-front">' +
          '<div class="pvl-fc-meta">' +
            '<span class="pvl-fc-num">CARD #' + esc(card.number) + " / " + allCards.length + "</span>" +
            '<span class="pvl-fc-suit" style="border-color:' + esc(ax.color) + "; color:" + esc(ax.color) + '">' + esc(ax.suit) + "</span>" +
          "</div>" +
          '<h3 class="pvl-fc-title">' + esc(card.title) + "</h3>" +
          '<p class="pvl-fc-maxim">' + esc(card.tension) + "</p>" +
          '<div class="pvl-fc-foot"><span>' + esc(ax.label) + "</span>" +
            '<button type="button" class="pvl-fc-flip-btn" data-flip-id="' + esc(card.id) + '" aria-pressed="' + (isFlipped ? "true" : "false") + '">' +
              (isSingleStudy ? "Flip to Back (Space)" : "Flip to Back") +
            "</button>" +
          "</div>" +
        "</div>";

      var backBody =
        '<div class="pvl-fc-face pvl-fc-back">' +
          '<div class="pvl-fc-meta">' +
            '<span class="pvl-fc-num">BACK &middot; ' + esc(card.title) + " (#" + esc(card.number) + ")</span>" +
            '<span class="pvl-fc-suit" style="border-color:' + esc(ax.color) + "; color:" + esc(ax.color) + '">' + esc(ax.suit) + "</span>" +
          "</div>" +
          answer(card) +
          '<div class="pvl-fc-foot"><span>' + linksHtml + "</span>" +
            '<button type="button" class="pvl-fc-flip-btn" data-flip-id="' + esc(card.id) + '" aria-pressed="' + (isFlipped ? "true" : "false") + '">Flip to Front</button>' +
          "</div>" +
        "</div>";

      return (
        '<article class="pvl-flashcard' + (isFlipped ? " is-flipped" : "") + '" id="card-' + esc(card.id) + '">' +
          (isFlipped ? backBody : frontBody) +
        "</article>"
      );
    }

    function render() {
      var list = filteredCards();
      studyStage.classList.toggle("is-play-mode", state.mode === "play");
      if (countEl) countEl.textContent = list.length + " of " + allCards.length + " cards";

      if (state.cursor >= list.length && state.mode !== "play") state.cursor = Math.max(0, list.length - 1);

      if (state.mode === "study" || state.mode === "play") {
        studyStage.hidden = false;
        gridMount.hidden = true;
        if (list.length === 0) {
          studyMount.innerHTML = '<div class="card"><p>No matching cards for current filter.</p></div>';
          if (posEl) posEl.textContent = "0 matching cards";
        } else if (state.mode === "play") {
          var gameCard = list[state.cursor];
          var done = state.cursor >= list.length;
          if (done) {
            studyMount.innerHTML = '<article class="card pvl-play-card"><p class="pvl-fc-attr">ROUND COMPLETE</p><h3>Nice work. You reached the end of this set.</h3><p>Self-score: ' + state.playScore + ' of ' + state.playAnswered + ' marked as remembered.</p><button type="button" class="btn primary" data-game-action="restart">Play again</button></article>';
            if (posEl) posEl.textContent = "Round complete · " + state.playAnswered + " cards answered";
          } else {
            var content = state.playRevealed
              ? answer(gameCard) + '<p>' + resources(gameCard) + '</p>' +
                '<div class="pvl-play-actions"><button class="btn primary" type="button" data-game-action="remembered">I remembered it</button>' +
                '<button class="btn" type="button" data-game-action="review">I missed it</button></div>'
              : '<p class="pvl-fc-maxim">' + esc(gameCard.tension) + '</p>' +
                '<button class="btn primary" type="button" data-game-action="reveal">Reveal answer</button>';
            studyMount.innerHTML = '<article class="pvl-flashcard pvl-play-card"><div class="pvl-fc-face pvl-fc-front">' +
              '<h3 class="pvl-fc-title">' + esc(gameCard.title) + '</h3>' + content + '</div></article>';
            if (posEl) posEl.textContent = "Card " + (state.cursor + 1) + " of " + list.length + " · self-score " + state.playScore;
          }
        } else {
          var current = list[state.cursor];
          studyMount.innerHTML = cardMarkup(current, state.flippedStudy, true);
          if (posEl) {
            posEl.textContent =
              "Card " + (state.cursor + 1) + " of " + list.length +
              " (" + (state.flippedStudy ? "Answer and further reading" : "Front question") + ")";
          }
          if (flipBtn) {
            flipBtn.textContent = state.flippedStudy ? "Flip to Front (Space)" : "Flip Card (Space)";
          }
        }
      } else {
        studyStage.hidden = true;
        gridMount.hidden = false;
        if (list.length === 0) {
          gridMount.innerHTML = '<div class="card"><p>No matching cards for current filter.</p></div>';
        } else {
          gridMount.innerHTML = list
            .map(function (c) {
              return cardMarkup(c, Boolean(state.flippedGrid[c.id]), false);
            })
            .join("");
        }
      }
    }

    function syncHash(card) {
      if (!card || !window.history || !window.history.replaceState) return;
      try {
        window.history.replaceState(null, "", "#" + card.id);
      } catch (e) {}
    }

    function applyHashSelection() {
      var raw = (window.location.hash || "").replace(/^#/, "").replace(/^card-/, "");
      if (!raw) return;
      var list = filteredCards();
      var idx = list.findIndex(function (c) {
        return c.id === raw || c.concept_id === raw;
      });
      if (idx === -1 && (state.axis !== "all" || state.query)) {
        state.axis = "all";
        state.query = "";
        if (searchEl) searchEl.value = "";
        document.querySelectorAll(".pvl-axis-filters [data-axis]").forEach(function (b) {
          b.classList.toggle("active", b.getAttribute("data-axis") === "all");
        });
        list = filteredCards();
        idx = list.findIndex(function (c) {
          return c.id === raw || c.concept_id === raw;
        });
      }
      if (idx !== -1) {
        state.cursor = idx;
        state.flippedStudy = false;
        if (state.mode === "grid") {
          var targetCard = document.getElementById("card-" + list[idx].id);
          if (targetCard && targetCard.scrollIntoView) {
            targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        }
      }
    }

    function step(delta) {
      var list = filteredCards();
      if (list.length === 0) return;
      state.cursor = (state.cursor + delta + list.length) % list.length;
      state.flippedStudy = false;
      syncHash(list[state.cursor]);
      render();
    }

    function resetRound() {
      state.cursor = 0;
      state.playScore = 0;
      state.playAnswered = 0;
      state.playRevealed = false;
      state.flippedStudy = false;
      state.flippedGrid = {};
    }

    function toggleMode(mode) {
      state.mode = mode;
      if (studyBtn) {
        studyBtn.classList.toggle("active", mode === "study");
        studyBtn.setAttribute("aria-pressed", mode === "study" ? "true" : "false");
      }
      if (playBtn) {
        playBtn.classList.toggle("active", mode === "play");
        playBtn.setAttribute("aria-pressed", mode === "play" ? "true" : "false");
      }
      if (gridBtn) {
        gridBtn.classList.toggle("active", mode === "grid");
        gridBtn.setAttribute("aria-pressed", mode === "grid" ? "true" : "false");
      }
      render();
    }

    document.querySelectorAll(".pvl-axis-filters [data-axis]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.axis = btn.getAttribute("data-axis") || "all";
        resetRound();
        document.querySelectorAll(".pvl-axis-filters [data-axis]").forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        render();
      });
    });

    if (searchEl) {
      searchEl.addEventListener("input", function () {
        state.query = searchEl.value || "";
        resetRound();
        render();
      });
    }

    if (studyBtn) studyBtn.addEventListener("click", function () { toggleMode("study"); });
    if (playBtn) playBtn.addEventListener("click", function () {
      resetRound();
      toggleMode("play");
    });
    if (gridBtn) gridBtn.addEventListener("click", function () { toggleMode("grid"); });
    if (prevBtn) prevBtn.addEventListener("click", function () { step(-1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { step(1); });
    if (flipBtn) {
      flipBtn.addEventListener("click", function () {
        state.flippedStudy = !state.flippedStudy;
        render();
      });
    }
    if (shuffleBtn) {
      shuffleBtn.addEventListener("click", function () {
        for (var i = state.order.length - 1; i > 0; i--) {
          var j = Math.floor(Math.random() * (i + 1));
          var tmp = state.order[i];
          state.order[i] = state.order[j];
          state.order[j] = tmp;
        }
        resetRound();
        render();
      });
    }

    document.addEventListener("click", function (ev) {
      var gameAction = ev.target.closest("[data-game-action]");
      if (gameAction && state.mode === "play") {
        var action = gameAction.getAttribute("data-game-action");
        if (action === "reveal") state.playRevealed = true;
        if (action === "remembered" || action === "review") {
          state.playAnswered += 1;
          if (action === "remembered") state.playScore += 1;
          state.cursor += 1;
          state.playRevealed = false;
        }
        if (action === "restart") {
          state.cursor = 0;
          state.playScore = 0;
          state.playAnswered = 0;
          state.playRevealed = false;
        }
        render();
        return;
      }
      var btn = ev.target.closest("[data-flip-id]");
      if (!btn) return;
      var id = btn.getAttribute("data-flip-id");
      if (state.mode === "study") {
        state.flippedStudy = !state.flippedStudy;
      } else {
        state.flippedGrid[id] = !state.flippedGrid[id];
      }
      render();
    });

    document.addEventListener("keydown", function (ev) {
      if (state.mode !== "study") return;
      var tag = (ev.target && ev.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (document.getElementById("cmdPaletteBackdrop") && document.getElementById("cmdPaletteBackdrop").classList.contains("is-open")) return;
      if (ev.key === "ArrowRight") {
        ev.preventDefault();
        step(1);
      } else if (ev.key === "ArrowLeft") {
        ev.preventDefault();
        step(-1);
      } else if (ev.code === "Space") {
        ev.preventDefault();
        state.flippedStudy = !state.flippedStudy;
        render();
      }
    });

    if (exportBtn) {
      exportBtn.addEventListener("click", function () {
        var rows = filteredCards().map(function (c) {
          var front = esc(c.title) + "<br>" + esc(c.tension);
          var back = "<b>" + esc(c.definition) + "</b><br>" + esc(c.context) +
            "<br>" + esc(c.scope_note) + "<br>" + resources(c);
          return [front.replace(/\t|\n/g, " "), back.replace(/\t|\n/g, " "), "engineering-concepts-in-a-flash axis-" + esc(c.axis)].join("\t");
        });
        var blob = new Blob([rows.join("\n") + "\n"], { type: "text/tab-separated-values;charset=utf-8" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = "engineering-concepts-in-a-flash.tsv";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      });
    }

    window.addEventListener("hashchange", function () {
      if (state.mode === "play") toggleMode("study");
      applyHashSelection();
      render();
    });

    applyHashSelection();
    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
