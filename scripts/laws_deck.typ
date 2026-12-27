#let deck = yaml("../_data/laws_deck.yml")
#let cards = deck.cards
#let axes_map = (:)
#for ax in deck.axes {
  axes_map.insert(ax.id, ax)
}

#set page(
  paper: "us-letter",
  margin: (x: 0.6in, y: 0.7in),
  footer: context [
    #set text(size: 7.5pt, fill: rgb("#64748b"), font: "Helvetica Neue")
    #deck.title #h(1fr) Sheet page #counter(page).display() of #counter(page).final().at(0)
  ],
)
#set text(font: "Helvetica Neue", size: 8.5pt, fill: rgb("#111827"))

#let card_w = 3.5in
#let card_h = 2.5in

#let render_front(card) = {
  let ax = axes_map.at(card.axis, default: (suit: "CARD", label: card.axis, color: "#334155"))
  box(
    width: card_w,
    height: card_h,
    inset: 11pt,
    stroke: (paint: rgb("#94a3b8"), thickness: 0.6pt, dash: "dashed"),
    radius: 4pt,
    fill: rgb("#ffffff"),
  )[
    #grid(
      columns: (1fr, auto),
      text(size: 7pt, weight: "bold", fill: rgb("#475569"))[FRONT #sym.dot.c \##card.number / 52],
      box(inset: (x: 5pt, y: 2pt), radius: 3pt, fill: rgb("#0f172a"))[
        #text(size: 6.8pt, weight: "bold", fill: rgb("#f8fafc"))[#ax.suit]
      ],
    )
    #v(6pt)
    #text(size: 12pt, weight: "bold", fill: rgb("#0f172a"))[#card.title]
    #v(1pt)
    #text(size: 7.2pt, style: "italic", fill: rgb("#475569"))[#card.attribution]
    #v(7pt)
    #line(length: 100%, stroke: 0.5pt + rgb("#cbd5e1"))
    #v(7pt)
    #text(size: 9pt, weight: "semibold", fill: rgb("#0f172a"))[#card.maxim]
    #v(1fr)
    #box(width: 100%, inset: 6pt, radius: 3pt, fill: rgb("#f8fafc"), stroke: 0.4pt + rgb("#e2e8f0"))[
      #text(size: 7.4pt, fill: rgb("#334155"))[*Question:* #card.tension]
    ]
  ]
}

#let render_back(card) = {
  let ax = axes_map.at(card.axis, default: (suit: "CARD", label: card.axis, color: "#334155"))
  box(
    width: card_w,
    height: card_h,
    inset: 10pt,
    stroke: (paint: rgb("#94a3b8"), thickness: 0.6pt, dash: "dashed"),
    radius: 4pt,
    fill: rgb("#f8fafc"),
  )[
    #grid(
      columns: (1fr, auto),
      text(size: 7pt, weight: "bold", fill: rgb("#0f172a"))[BACK #sym.dot.c #card.title (\##card.number)],
      text(size: 6.8pt, fill: rgb("#475569"))[#ax.label],
    )
    #v(4pt)
    #text(size: 7.2pt, fill: rgb("#1e293b"))[*Tells:* #card.tells.join(" | ")]
    #v(4pt)
    #text(size: 7.3pt, fill: rgb("#0f172a"))[*Counter-move:* #card.counter_move]
    #v(4pt)
    #box(width: 100%, inset: (x: 5pt, y: 4pt), radius: 3pt, fill: rgb("#ecfdf5"), stroke: 0.4pt + rgb("#6ee7b7"))[
      #text(size: 7pt, fill: rgb("#065f46"))[*Check:* #card.invariant]
    ]
    #v(4pt)
    #text(size: 7pt, fill: rgb("#7f1d1d"))[*Trap:* #card.trap]
    #v(1fr)
    #text(size: 6pt, fill: rgb("#475569"))[panoramicviewlabs.github.io/cards/ #sym.dot.c #card.syllabus_url]
  ]
}

#let blank_slot() = box(
  width: card_w,
  height: card_h,
  inset: 12pt,
  stroke: (paint: rgb("#e2e8f0"), thickness: 0.5pt, dash: "dotted"),
  radius: 4pt,
)[
  #align(center + horizon)[
    #text(size: 7.5pt, fill: rgb("#94a3b8"))[Laws of Software Engineering in a Flash #sym.dot.c Notes / Blank Card]
  ]
]

#let chunks = cards.chunks(6)
#for sheet in chunks {
  let padded = sheet
  while padded.len() < 6 {
    padded.push(none)
  }

  align(center)[
    #grid(
      columns: (card_w, card_w),
      rows: (card_h, card_h, card_h),
      gutter: 0.15in,
      ..padded.map(c => if c == none { blank_slot() } else { render_front(c) })
    )
  ]
  pagebreak()

  // Mirror columns per row so duplex long-edge flip aligns Front[i] with Back[i].
  let mirrored = (
    padded.at(1), padded.at(0),
    padded.at(3), padded.at(2),
    padded.at(5), padded.at(4),
  )
  align(center)[
    #grid(
      columns: (card_w, card_w),
      rows: (card_h, card_h, card_h),
      gutter: 0.15in,
      ..mirrored.map(c => if c == none { blank_slot() } else { render_back(c) })
    )
  ]
  if sheet != chunks.last() {
    pagebreak()
  }
}
