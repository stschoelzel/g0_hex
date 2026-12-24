// g0 Hex Race: the track deck. One source for the print PDF, the overview and the website picture.
// Build all files with: python tracks/build.py
#let mode = sys.inputs.at("mode", default: "print")
#let ink = rgb("#14101C")
#let pink = rgb("#FF3388")
#let W = 63mm
#let H = 88mm
#let pad = 4mm

// Same roles as on the website and in the Godot game: Orbitron for names and numbers, 3270 for small labels.
// The thin outline makes 3270 strong enough for print.
#let hud(size: 8.5pt, fill: ink, ..a) = text(font: "IBM 3270", size: size, fill: fill, stroke: .15pt + fill, ..a)
#let display(size: 15pt, ..a) = text(font: "Orbitron", weight: 800, size: size, tracking: -.02em, ..a)
#set text(font: "Karrik", size: 8pt, fill: ink, features: ("zero",), lang: "en")
#set par(leading: .5em, spacing: .6em)

// number, name, code, events by cluster, Walls as (cluster, place on the cross row), clusters at the side as (cluster, turn)
// Code: S straight ahead, L left, R right. A small letter turns with no new cluster.
#let cards = (
  ("1", "Runway", "S", ("2": "B"), (), ()),
  ("1B", "Runway", "S", ("2": "D"), (), ()),
  ("2", "Long Take", "SS", ("2": "D"), (), ()),
  ("2B", "Long Take", "SS", ("1": "B", "3": "D"), (), ()),
  ("3", "Left Hook", "L", ("1": "C"), (), ()),
  ("3B", "Left Hook", "L", ("2": "B"), (), ()),
  ("4", "Right Hook", "R", ("1": "C"), (), ()),
  ("4B", "Right Hook", "R", ("2": "B"), (), ()),
  ("5", "Chicane", "LR", ("3": "B"), (), ()),
  ("5B", "Chicane", "LR", ("2": "D"), (), ()),
  ("6", "Switchback", "RL", ("2": "W"), (), ()),
  ("7", "Left Hairpin", "SlL", ("2": "C"), "hairpin", ()),
  ("7B", "Left Hairpin", "SlL", ("3": "B"), "hairpin", ()),
  ("8", "Right Hairpin", "SrR", ("2": "C"), "hairpin", ()),
  ("8B", "Right Hairpin", "SrR", ("3": "B"), "hairpin", ()),
  ("9", "Needle", "SS", ("2": "B"), ((2, 2), (2, -2)), ()),
  ("9B", "Needle", "SS", ("2": "C"), ((2, 2), (2, -2)), ()),
  ("10", "Twin Gate", "S", ("1": "W", "2": "C"), ((1, 2), (1, -2)), ()),
  ("11", "Sweeper", "SL", ("2": "D", "3": "B"), (), ()),
  ("11B", "Sweeper", "SL", ("2": "C", "3": "D"), (), ()),
  ("12", "Snake", "LRR", ("2": "B"), ((3, 2), (3, 1)), ()),
  ("13", "Diamond", "S", ("3": "B", "4": "C"), (), ((1, 1), (1, -1))),
  ("13B", "Diamond", "S", ("3": "C", "4": "D"), (), ((1, 1), (1, -1))),
  ("14", "Arena", "LRRRR", ("3": "C", "5": "B"), "arena", ((1, -1),)),
  ("15", "Roundabout", "LRRl", ("3": "B", "6": "C"), (), ((1, -2), (4, -2))),
  ("", "Finish in Sight", none, (:), (), ()),
  ("", "Finish", "S", (:), (), ()),
)
#let start = ("", "Start", "S", (:), (), ())

// ---- hex geometry ----
#let DQ = (1, 1, 0, -1, -1, 0)
#let DR = (0, -1, -1, 0, 1, 1)
#let CQ = (3, 5, 2, -3, -5, -2)
#let CR = (2, -3, -5, -2, 3, 5)
#let base(q, r) = (calc.sqrt(3) * (q + r / 2), 1.5 * r)
#let fix = { let (x, y) = base(3, 2); -90deg - calc.atan2(x, y) }
#let P(q, r) = { let (x, y) = base(q, r); (x * calc.cos(fix) - y * calc.sin(fix), x * calc.sin(fix) + y * calc.cos(fix)) }
#let off = range(-2, 3).map(a => range(-2, 3).map(b => (a, b))).flatten().chunks(2).filter(((a, b)) => calc.abs(a + b) <= 2)
#let add(a, b, n: 1) = (a.at(0) + b.at(0) * n, a.at(1) + b.at(1) * n)
#let D(k) = (DQ.at(k), DR.at(k))
#let C(k) = (CQ.at(k), CR.at(k))
#let turn = (S: 0, L: 1, R: 5, l: 1, r: 5)

#let layout-of(c) = {
  let (id, name, seq, ev, walls, sides) = c
  let d = 0
  let ch = ((0, 0, 0),)
  for l in seq {
    d = calc.rem(d + turn.at(l), 6)
    if l in ("l", "r") { let x = ch.pop(); ch.push((x.at(0), x.at(1), d)); continue }
    let x = add(ch.last(), C(d))
    ch.push((x.at(0), x.at(1), d))
  }
  let main = ch.len()
  let last = ch.last()
  if name == "Arena" { last = ch.at(3); d = 0 }
  for (k, e) in sides {
    let dn = (if k < main { ch.at(k) } else { ch.at(k - 1) }).at(2)
    let x = add(ch.at(k - 1), C(calc.rem(dn + e + 6, 6)))
    ch.push((x.at(0), x.at(1), 0))
  }
  let at(i) = (ch.at(i).at(0), ch.at(i).at(1))
  let to(a, b) = range(6).find(k => add(at(a), C(k)) == at(b))
  let marks = ()
  for (k, t) in ev {
    let j = int(k) - 1
    // direction of the Boost arrow: to the next cluster, in the last cluster to the exit
    let dir = if t != "B" { 0 } else if name == "Arena" { to(4, 3) } else if name == "Diamond" { 0 } else if j + 1 < main { to(j, j + 1) } else { ch.at(j).at(2) }
    marks.push((at(j), t, dir))
  }
  let inside(p, i) = off.any(o => add(at(i), o) == p)
  if walls == "hairpin" {
    for o in off { if range(6).any(k => inside(add(o, D(k)), 2)) { marks.push((o, "W", 0)) } }
  } else if walls == "arena" {
    for o in off { if calc.max(calc.abs(o.at(0)), calc.abs(o.at(1)), calc.abs(o.at(0) + o.at(1))) <= 1 { marks.push((add(C(0), o), "W", 0)) } }
  } else {
    for (i, k) in walls { let e = calc.rem(ch.at(i - 1).at(2) + 1, 6); marks.push((add(at(i - 1), D(e), n: k), "W", 0)) }
  }
  // two neighbours never have the same shade
  let shade = ()
  for j in range(ch.len()) {
    let used = range(j).filter(k => range(6).any(x => add(at(k), C(x)) == at(j))).map(k => shade.at(k))
    shade.push(range(9).find(z => z not in used))
  }
  (ch: ch.map(x => (x.at(0), x.at(1))), marks: marks, shade: shade, exit: ((last.at(0), last.at(1)), d))
}

#let tone = (B: rgb("#FFB347"), D: rgb("#6B6478"), C: rgb("#1F9E7F"), W: ink)
#let long = (B: "Boost", D: "Drag", C: "Charge Pad", W: "Wall")
#let corners(r) = range(6).map(k => { let a = { let (x, y) = P(1, 0); calc.atan2(x, y) } + 30deg + k * 60deg; (r * calc.cos(a), r * calc.sin(a)) })
#let poly(x, y, pts, ..a) = place(top + left, dx: x, dy: y, polygon(..pts, ..a))
#let hexagon(x, y, s, f, sw: .35pt) = poly(x, y, corners(s * .98), fill: f, stroke: sw + ink)
#let at-center(x, y, body) = place(top + left, dx: x - 5mm, dy: y - 5mm, box(width: 10mm, height: 10mm, align(center + horizon, body)))
#let shape(a, s, pts) = pts.map(((x, y)) => (s * (x * calc.cos(a) - y * calc.sin(a)), s * (x * calc.sin(a) + y * calc.cos(a))))
#let symbol-on(x, y, s, t, dir) = {
  hexagon(x, y, s, tone.at(t))
  if t == "B" {
    let (vx, vy) = P(..D(dir))
    poly(x, y, shape(calc.atan2(vx, vy), s, ((.8, 0), (-.45, .6), (-.15, 0), (-.45, -.6))), fill: ink)
  } else if t != "W" { at-center(x, y, text(font: "IBM 3270", size: s * 1.5, fill: white, stroke: .3pt + white, t)) }
}

#let diagram(c, w, h) = {
  let l = layout-of(c)
  let hexes = l.ch.enumerate().map(((i, x)) => off.map(o => (add(x, o), i))).join()
  let entry = (P(..C(0).map(v => -v * .86)), P(..C(0).map(v => -v * .58)))
  let (last, d) = l.exit
  let leave = (P(..add(last, C(d), n: .58)), P(..add(last, C(d), n: .86)))
  let all = hexes.map(x => P(..x.at(0))) + entry + leave
  let xs = all.map(p => p.at(0)); let ys = all.map(p => p.at(1))
  let (x0, x1, y0, y1) = (calc.min(..xs) - 1, calc.max(..xs) + 1, calc.min(..ys) - 1, calc.max(..ys) + 1)
  let s = calc.min(2.35mm, w / (x1 - x0), h / (y1 - y0))
  let X(p) = w / 2 + s * (p.at(0) - (x0 + x1) / 2)
  let Y(p) = h / 2 + s * (p.at(1) - (y0 + y1) / 2)
  box(width: w, height: h, {
    let grey = (white, rgb("#DCDCE2"), rgb("#C4C4CD"))
    for (q, i) in hexes { let p = P(..q); hexagon(X(p), Y(p), s, grey.at(calc.min(l.shade.at(i), 2))) }
    for (a, b) in (if c.at(1) == "Finish" { (entry,) } else { (entry, leave) }) {
      let t = calc.atan2(b.at(0) - a.at(0), b.at(1) - a.at(1))
      poly(X(a), Y(a), shape(t, s, ((0, -.4), (1.0, -.4), (1.0, -1.05), (2.5, 0), (1.0, 1.05), (1.0, .4), (0, .4))), fill: pink)
    }
    let marked = l.marks.map(m => m.at(0))
    if c.at(1) != "Start" and l.ch.len() > 1 {
      for (i, x) in l.ch.enumerate() {
        let q = ((-1, 1), (0, 1), (1, -1), (2, -1), (-2, 1)).map(o => add(x, o)).find(q => q not in marked)
        if q == none { continue }
        let p = P(..q); at-center(X(p), Y(p), display(size: s * 1.05)[#(i + 1)])
      }
    }
    for (q, t, dir) in l.marks { let p = P(..q); symbol-on(X(p), Y(p), s, t, dir) }
    if c.at(1) == "Start" {
      let g = hexes.map(x => x.at(0)).sorted(key: q => { let p = P(..q); (-calc.round(p.at(1), digits: 3), p.at(0)) }).slice(0, 6).rev()
      for (i, q) in g.enumerate() { let p = P(..q); at-center(X(p), Y(p), display(size: s * 1.1)[#(i + 1)]) }
    }
    if c.at(1) == "Finish" {
      let (ux, uy) = P(..C(0)); let n = calc.sqrt(ux * ux + uy * uy); let (ux, uy) = (ux / n, uy / n)
      let b = P(..last)
      for i in range(-6, 6) { for j in range(2) {
        let p = (b.at(0) + ux * (4.15 + j * .75) - uy * i * .75, b.at(1) + uy * (4.15 + j * .75) + ux * i * .75)
        place(top + left, dx: X(p), dy: Y(p) - s * .75, rect(width: s * .75, height: s * .75, stroke: .3pt + ink, fill: if calc.even(i + j) { ink } else { white }))
      } }
    }
  })
}

#let notes = (
  "Arena": [Fly one time around the center, CW or CCW, before you leave.],
  "Roundabout": [Two paths. Select one.],
  "Finish": [The exit is the finish line. If a frame is here at the end of a round, the next round is the last round.],
  "Start": [1 to 6 are the grid. The arrow shows the exit.],
)

#let front(c) = {
  let (id, name, seq, ev, walls, sides) = c
  box(width: W, height: H, fill: white, inset: pad, {
    place(top + left, rect(width: 100%, height: 1.1mm, fill: pink))
    place(top + left, dy: 2mm, hud[Track])
    if id != "" { place(top + right, dy: 2.5mm, display(size: 9pt)[#id]) }
    if seq == none {
      place(top + left, dy: 7.5mm, { set par(leading: .28em); display(size: 27pt)[Finish\ in Sight] })
      place(top + left, dy: 38mm, line(length: 100%, stroke: .6pt + ink))
      place(top + left, dy: 41.5mm, box(width: 100%, { set text(size: 10.5pt); set par(leading: .55em, spacing: .9em); [Tell all pilots.]; parbreak(); [Turn the next card immediately.]; parbreak(); [From now on, each new card can be the finish.] }))
    } else {
      place(top + left, dy: 7mm, display[#name])
      let note = notes.at(name, default: none)
      let low = if note == none { 7mm } else if name == "Finish" { 11.5mm } else { 13.5mm }
      if name in ("Roundabout", "Start") { low = if name == "Start" { 7mm } else { 10.5mm } }
      place(top + left, dy: 15.5mm, diagram(c, W - 2 * pad, H - 2 * pad - 15.5mm - low - 1mm))
      place(bottom + left, box(width: 100%, height: low, {
        place(top + left, line(length: 100%, stroke: .6pt + ink))
        place(top + left, dy: 2mm, box(width: 100%, {
          let kinds = layout-of(c).marks.map(m => m.at(1))
          let shown = ("B", "D", "C", "W").filter(t => t in kinds)
          if shown.len() > 0 {
            stack(dir: ltr, spacing: 3.2mm, ..shown.map(t => {
              let n = kinds.filter(k => k == t).len()
              box(width: 3mm, height: 3mm, symbol-on(1.5mm, 1.5mm, 1.5mm, t, 2)); h(1.1mm)
              box(height: 3mm, align(horizon, if t == "W" { hud[#n #if n == 1 [Wall] else [Walls]] } else { hud(long.at(t)) }))
            }))
            if note != none { v(-.2mm) }
          }
          note
        }))
      }))
    }
  })
}

#let logo = bytes(read("../assets/g0_logo_plain.svg").replace(regex("#[0-9A-Fa-f]{6}"), "#FF3388"))
#let back = box(width: W, height: H, fill: white, inset: pad, {
  place(top + left, rect(width: 100%, height: 100%, stroke: .9pt + pink))
  place(center + horizon, image(logo, width: 25mm))
  place(bottom + center, dy: -4mm, hud(size: 9.5pt, fill: pink)[Track])
})

#if mode == "print" {
  set document(title: "g0 Hex Race - Track deck", author: "madsomeness")
  set page("a4", margin: 0pt)
  let (mx, my) = ((210mm - 3 * W) / 2, (297mm - 3 * H) / 2)
  let sheets = cards.chunks(9)
  for (n, sheet) in sheets.enumerate() {
    page({
      for (i, c) in sheet.enumerate() { place(top + left, dx: mx + calc.rem(i, 3) * W, dy: my + calc.quo(i, 3) * H, front(c)) }
      for i in range(4) {
        place(top + left, dx: mx + i * W, line(angle: 90deg, length: 297mm, stroke: .5pt + ink))
        place(top + left, dy: my + i * H, line(length: 210mm, stroke: .5pt + ink))
      }
      place(top + left, dx: mx + pad, dy: 9mm, hud[g0 track deck, sheet #(n + 1) of #sheets.len()])
      place(top + left, dx: mx + W + pad, dy: 9mm, hud[100 %, duplex on the long edge])
      place(top + left, dx: mx + 2 * W + pad, dy: 9mm, hud[Cut from this side])
    })
    page(for i in range(9) { place(top + left, dx: mx + calc.rem(i, 3) * W, dy: my + calc.quo(i, 3) * H, back) })
  }
} else if mode == "overview" {
  set page(width: 7 * W + 8 * 4mm, height: 4 * H + 5 * 4mm, margin: 0pt, fill: rgb("#F4F6F5"))
  for (i, c) in ((start,) + cards).enumerate() {
    place(top + left, dx: 4mm + calc.rem(i, 7) * (W + 4mm), dy: 4mm + calc.quo(i, 7) * (H + 4mm), front(c))
  }
} else if mode == "row" {
  // for the rulebook on the website
  let pick = (start,) + ("9", "7B", "14").map(n => cards.find(c => c.at(0) == n)) + (cards.at(25),)
  set page(width: 5 * W + 4 * 5mm + 2mm, height: H + 2mm, margin: 0pt, fill: none)
  for (i, c) in pick.enumerate() { place(top + left, dx: 1mm + i * (W + 5mm), dy: 1mm, box(stroke: .6pt + ink, front(c))) }
} else {
  // a few cards for the website, like a hand of cards
  let pick = ("9", "7B", "14", "12").map(n => cards.find(c => c.at(0) == n))
  set page(width: 252mm, height: 128mm, margin: 0pt, fill: none)
  let hand = (back,) + pick.map(front)
  for (i, card) in hand.enumerate() {
    let a = (i - 2) * 7deg
    place(top + left, dx: 94.5mm + (i - 2) * 42mm, dy: 14mm + calc.pow(i - 2, 2) * 4mm, rotate(a, box(stroke: .6pt + ink, card)))
  }
}
