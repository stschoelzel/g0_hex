// One round of g0 Hex Race as a step-by-step board. All moves follow the rulebook.
// Each step has labels on the board. A label opens a bubble that explains the event.
(() => {
  const PINK = '#FF3388', MINT = '#96FFE1', WHITE = '#F7F5EF', INK = '#14101C', BLUE = '#5BA8FF';
  const K = .6, H = .13, S = Math.sqrt(3) / 2;                 // tilt, height of one level, row distance
  const FRAME = [[-.39,.216],[-.237,.211],[.13,.075],[.347,.048],[.398,.034],[.358,.03],[.358,-.03],[.398,-.034],[.4,-.045],[.13,-.075],[-.237,-.211],[-.39,-.216],[-.373,-.092],[-.4,-.085],[-.4,.085],[-.373,.091]];
  // Pilots in race order: axial position, old Vector, new Vector, G at the start of the round
  const start = [
    { n: 'Pink', c: PINK, q: 4, r: 1, old: 2, v: 2, g: 1 },
    { n: 'White', c: WHITE, q: 3, r: 1, old: 2, v: 2, g: 0 },
    { n: 'Mint', c: MINT, q: 2, r: 2, old: 3, v: 4, g: 0 },
    { n: 'Blue', c: BLUE, q: -1, r: 2, old: 4, v: 5, g: 0 }];
  const BOOST = [6, 0], LIMIT = 9;
  // fly: [pilot, move]; move: 0 = straight, 1 = curve to the left, -1 = curve to the right, 's' = Slipstream, one step straight past a frame
  // on: [label, title, text, place, side]. place: number = move in this step, { p } = frame of a pilot, { boost } = the Boost. side 1 = label below
  // The numbers in the bubbles come from the moves, not from the texts.
  const steps = [
    { say: 'Pink leads, then White, Mint and Blue. Select a label on the board to see what it means.', on: [
      ['Start tile', 'The start tile', 'Each pilot starts the round on a start tile in their own color. It counts as a tile: a rival who flies over it does a Cross.', { p: 0 }],
      ['Boost', 'The Boost', 'This hex gives you one more step. It also turns your nose one side toward its arrow, with no G.', { boost: 1 }]] },
    { say: 'All pilots select a Vector in secret and show it at the same time. It is the number of steps you must make.', vector: true, on: [
      ['V2', 'White holds V2', 'The same Vector as before costs nothing. White must make two steps.', { p: 1 }],
      ['V4', 'Mint goes up to V4', 'You can go up by one level in each round, with no G. You can brake as hard as you want, but each level down costs 1 G.', { p: 2 }],
      ['V5', 'Blue goes up to V5', 'Five steps. Blue is fast, but at V5 each curve costs 2 G.', { p: 3 }]] },
    { say: 'The leader starts. Each pilot lays one tile and puts the frame on it. White lands on the start tile of Pink.', fly: [[0,0],[1,0],[2,0],[3,0]], on: [
      ['Cross', 'White crosses Pink', 'There is a tile of a rival below, and the line is not the same. The two fields push against each other. That is a Ride: this step is free, and the counter of White does not go down.', 1],
      ['Clean', 'Mint flies clean', 'There is no tile below, and a straight line costs no G. The counter goes down by one.', 2]] },
    { say: 'White flies in the line of Pink. Mint curves toward them.', fly: [[0,0],[1,0],[2,1],[3,0]], on: [
      ['Follow', 'White follows Pink', 'The tile below has the same line. The field of Pink holds White, so even a tight curve costs 1 G at most. A Follow gives no Ride.', 1],
      ['Clean air', 'Pink gets clean air', 'Two straight tiles in a row remove 1 G. A curve stops the count.', 0],
      ['Curve', 'Mint curves', 'A curve costs half of your Vector, rounded down. Mint flies at V4.', 2]] },
    { say: 'White flies past Pink. Mint goes over two lines at the same time.', fly: [[1,'s'],[2,0],[3,0]], on: [
      ['Slipstream', 'White flies past Pink', 'White had a Ride in this round, Pink is directly in front, and the hex behind Pink is free. Thus White can pay 1 G and jump two hexes with one step.', 0],
      ['High', 'Mint crosses at High', 'This is the third tile in the stack. A Cross costs 1 G at Mid and 2 G at High. Mint gets a Ride. The stack is now full.', 1],
      ['Ride', 'Blue gets a Ride', 'Blue flies over the start tile of Mint. The pilots at the back find more tiles to cross. That is how they catch up.', 2]] },
    { say: 'Mint flies onto the Boost. Blue follows the line of Mint.', fly: [[2,0],[3,0]], on: [
      ['Boost', 'Mint takes the Boost', 'Mint gets one more step. The nose turns toward the arrow: a curve with no G. This is also the second straight tile in a row.', 0],
      ['Follow', 'Blue follows Mint', 'The tile below has the same line. It is also the second straight tile in a row for Blue.', 1]] },
    { say: 'Two steps for Mint and two for Blue. Mint takes the lead, and Blue turns toward Pink.', fly: [[2,0],[3,0],[2,0],[3,1]], on: [
      ['Clean air', 'Mint leads', 'Two straight tiles in a row remove 1 G. Mint used the last step and is done for this round.', 2],
      ['Second Ride', 'Blue rides again', 'The curve of Mint is below, and Blue goes straight: a Cross, and a Ride. Two Rides are the maximum in one round.', 1],
      ['Curve', 'Blue turns toward Pink', 'At V5 this curve costs 2 G. The nose now points at Pink.', 3, 1]] },
    { say: 'Blue has one step, and Pink is in the way.', fly: [[3,0]], on: [
      ['Push', 'Blue pushes Pink', 'Pink moves one hex in the direction of Blue. Each of the two pilots gets 1 G. Pink lays no tile for this move. Blue had a Ride, so a Slipstream was also possible.', { p: 0 }],
      ['No Ride', 'A third Cross', 'Blue also crosses the line of Pink and pays for it. But Blue already had two Rides, so the step counts as usual.', 0, 1]] },
    { say: 'All tiles come off. Mint leads, White is second, and Pink dropped from first to third.', clear: true, on: [
      ['New leader', 'Mint starts the next round', 'The pilot with the shortest way to the exit goes first. The leader has the track, but nobody to ride.', { p: 2 }],
      ['5 G', 'Blue has 5 G', 'Up to 6 G nothing happens. One more curve at V5 is 7 G, a Greyout: Blue could not go faster in the next round. Above 9 G Blue is a Dead Stick.', { p: 3 }, 1]] }
  ];
  const svg = document.getElementById('board'), say = document.getElementById('say'), dash = document.getElementById('dash');
  const back = document.getElementById('back'), next = document.getElementById('next');
  const X = (q, r) => q + r / 2, Y = r => r * S * K;
  const hex = (s = 1) => [[0,-1],[1,-.5],[1,.5],[0,1],[-1,.5],[-1,-.5]].map(([a, b]) => [a * .5 * s, b * s / Math.sqrt(3)]);
  const pts = a => a.map(p => p.map(n => n.toFixed(3)).join()).join(' ');
  const dir = h => [Math.cos(h * Math.PI / 3), -Math.sin(h * Math.PI / 3)];

  let grid = '';
  for (let r = 0; r < 4; r++) for (let q = -2; q < 11; q++) {
    const x = X(q, r); if (x < 0 || x > 9) continue;
    grid += `<polygon points="${pts(hex(.97).map(([a, b]) => [x + a, Y(r) + b * K]))}"/>`;
  }
  const boost = `<g transform="translate(${X(...BOOST)} ${Y(BOOST[1])}) scale(1 ${K})"><polygon points="${pts(hex(.8))}" fill="#FFB347"/><path d="M-.2 -.2L0 0L-.2 .2M.02 -.2L.22 0L.02 .2" fill="none" stroke="${INK}" stroke-width=".09"/></g>`;
  // a hexagonal tile with a visible front side
  const tile = (x, y, z, h, c, top) => {
    const f = hex(.95).map(([a, b]) => [x + a, y + b * K - z]), low = [f[2], f[3], f[4]];
    return `<polygon points="${pts([...low, ...low.slice().reverse().map(([a, b]) => [a, b - h])])}" fill="${c}"/>` +
      `<polygon points="${pts([...low, ...low.slice().reverse().map(([a, b]) => [a, b - h])])}" fill="${INK}" opacity=".45"/>` +
      `<g transform="translate(${x} ${(y - z - h).toFixed(3)}) scale(1 ${K})"><polygon points="${pts(hex(.95))}" fill="${c}"/>${top}</g>`;
  };
  // Plays the round up to step i with the rules of the rulebook.
  const DQ = [1, 1, 0, -1, -1, 0], DR = [0, -1, -1, 0, 1, 1];
  function at(i) {
    const p = start.map(o => ({ ...o, v: o.old, left: null, nose: 0, run: 0, rides: 0 }));
    let log = [], tiles = p.map((o, w) => ({ w, q: o.q, r: o.r, lv: 0, start: true }));
    const under = o => tiles.filter(t => t.q === o.q && t.r === o.r);
    for (let k = 0; k <= i; k++) {
      const s = steps[k], fresh = k === i;
      if (s.vector) p.forEach((o, w) => { o.v = o.left = start[w].v; });
      (s.fly || []).forEach(([w, move]) => {
        const o = p[w], d = o.nose, turn = move === 's' ? 0 : move, out = (d + turn + 6) % 6;
        let nose = out;
        const from = a => p.find(b => b.q === a.q && b.r === a.r);
        let q = o.q + DQ[d], r = o.r + DR[d];
        const cost = [];
        const hit = from({ q, r });
        if (move === 's') { q += DQ[d]; r += DR[d]; o.g += 1; cost.push(['Slipstream', 1]); }
        else if (hit) {
          // straight on, or diagonally if a frame is in the way
          const to = [0, 1, 5].map(t => ({ q: q + DQ[(d + t) % 6], r: r + DR[(d + t) % 6] })).find(a => !from(a));
          Object.assign(hit, to, { fresh }); hit.g++; o.g++; cost.push(['Push', 1]);
        }
        const below = under({ q, r }), top = below[below.length - 1], curve = turn ? Math.floor(o.v / 2) : 0;
        const line = [(d + 3) % 6, out].sort().join();
        let ride = false;
        const same = top && top.line === line, bend = same ? Math.min(curve, 1) : curve;
        o.g += bend;
        if (turn) cost.push([`Curve at V${o.v}`, bend]);
        if (top && !same) { o.g += below.length; ride = o.rides < 2; cost.push([`Cross at ${below.length > 1 ? 'High' : 'Mid'}`, below.length]); }
        if (ride) o.rides++; else o.left--;
        // the arrow of the Boost points to direction 0; it turns the nose one side toward the arrow
        if (q === BOOST[0] && r === BOOST[1]) {
          if (out === 3) o.left--;
          else { o.left++; if (out) nose = out < 3 ? out - 1 : (out + 1) % 6; }
        }
        o.run = turn ? 0 : o.run + 1;
        if (o.run === 2) { o.run = 0; if (o.g) cost.push(['Two straights', -1]); o.g = Math.max(0, o.g - 1); }
        tiles.push({ w, q, r, a: d, b: out, line, lv: below.length, fresh });
        if (fresh) log.push({ w, q, r, a: d, b: out, top, cost, g: o.g });
        Object.assign(o, { q, r, nose, fresh });
      });
      if (s.clear) { tiles = []; p.forEach(o => { o.left = null; }); }
      if (!fresh) p.forEach(o => { o.fresh = false; });
    }
    return { p, tiles, log };
  }
  const wrap = document.getElementById('stage'), scroll = document.getElementById('scroll'), tags = document.getElementById('tags');
  const bubble = document.getElementById('bubble'), ring = document.getElementById('ring'), jump = document.getElementById('jump');
  const VB = { x: -.62, y: -1.12, w: 10.24, h: 3.42 };
  const seen = new Set();
  const line = o => { const [ax, ay] = dir(o.a), [bx, by] = dir(o.b), m = .475; return `<path d="M${-ax * m} ${-ay * m}Q0 0 ${bx * m} ${by * m}" fill="none" stroke="${INK}" stroke-width=".15"/>`; };
  const outline = `<polygon points="${pts(FRAME)}" fill="none" stroke="${INK}" stroke-width=".04" stroke-linejoin="round"/>`;
  let i = 0, open = -1, marks = [];

  function draw(forward) {
    const { p, tiles, log } = at(i), out = [];
    const height = (q, r) => tiles.filter(a => a.q === q && a.r === r).length;
    tiles.forEach((o, n) => out.push([o.r, o.lv, n, o.fresh, tile(X(o.q, o.r), Y(o.r), o.lv * H, H * .8, p[o.w].c, o.start ? outline : line(o))]));
    p.forEach((o, n) => out.push([o.r, height(o.q, o.r), 99 + n, o.fresh,
      tile(X(o.q, o.r), Y(o.r), height(o.q, o.r) * H, H * 1.15, o.c, `<g transform="rotate(${-60 * o.nose})"><polygon points="${pts(FRAME)}" fill="${INK}"/></g>`)]));
    out.sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]);
    svg.innerHTML = `<g fill="none" stroke="#4a4256" stroke-width=".035">${grid}</g>${boost}` +
      out.map(o => `<g class="piece${o[3] && forward ? ' new' : ''}">${o[4]}</g>`).join('');

    marks = steps[i].on.map(([label, title, text, place, below]) => {
      const m = typeof place === 'number' ? log[place] : null;
      const w = m ? m.w : place.p, o = m || (place.boost ? { q: BOOST[0], r: BOOST[1] } : p[w]);
      const frame = p.some(b => b.q === o.q && b.r === o.r), z = height(o.q, o.r) * H + (frame ? H * 1.15 : -H * .2);
      return { label, title, text, below, m, w, c: w === undefined ? '#FFB347' : p[w].c, x: X(o.q, o.r), y: Y(o.r) - (place.boost ? 0 : z), foot: Y(o.r) };
    });
    tags.innerHTML = marks.map((m, n) => {
      const y = m.below ? m.foot + K * .5 : m.y - K * .5;
      return `<button type="button" class="tag${m.below ? ' below' : ''}${seen.has(i + '.' + n) ? ' seen' : ''}" aria-expanded="false" aria-controls="bubble" style="--c:${m.c};left:${(m.x - VB.x) / VB.w * 100}%;top:${(y - VB.y) / VB.h * 100}%">${m.label}</button>`;
    }).join('');
    say.textContent = steps[i].say;
    dash.innerHTML = p.map(o => `<tr><td><span class="chip" style="background:${o.c}"></span>${o.n}</td><td>V${o.v}</td><td>${o.left === null ? '-' : o.left}</td><td${o.g >= 7 ? ' class="full"' : ''}>${o.g} of ${LIMIT}</td></tr>`).join('');
    back.disabled = i === 0;
    next.textContent = i === steps.length - 1 ? 'Start again' : 'Next step';
    [...jump.children].forEach((b, n) => { b.className = n <= i ? 'on' : ''; n === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); });
    close();
    // on small screens the board is wider than the screen: move to the labels
    const mid = marks.reduce((a, m) => a + m.x, 0) / marks.length;
    pan(mid);
  }
  const pan = x => { scroll.scrollLeft = (x - VB.x) / VB.w * tags.offsetWidth - scroll.clientWidth / 2; };

  // Two small hexes: the line below and the line of the pilot
  const lines = m => {
    if (!m.m || !m.m.top) return '';
    const h = (c, body, x) => `<g transform="translate(${x} 0)"><polygon points="${pts(hex(.95))}" fill="${c}" stroke="${INK}" stroke-width=".03"/>${body}</g>`;
    const t = m.m.top;
    return `<figure><svg viewBox="-.56 -.62 2.42 1.24" aria-hidden="true">${h(start[t.w].c, t.start ? outline : line(t), 0)}${h(m.c, line(m.m), 1.3)}</svg><figcaption><span>${t.start ? 'Start tile' : 'Line below'}</span><span>Line of ${start[m.w].n}</span></figcaption></figure>`;
  };
  const bill = m => !m.m ? '' : `<dl>${m.m.cost.map(([a, n]) => `<div><dt>${a}</dt><dd>${n > 0 ? '+' : ''}${n} G</dd></div>`).join('')}<div class="sum"><dt>${start[m.w].n} now has</dt><dd>${m.m.g} G</dd></div></dl>`;

  function show(n, focus) {
    const m = marks[n], last = n === marks.length - 1, end = i === steps.length - 1;
    open = n; seen.add(i + '.' + n);
    [...tags.children].forEach((b, k) => { b.setAttribute('aria-expanded', k === n); if (k === n) b.classList.add('seen'); });
    ring.innerHTML = `<polygon points="${pts(hex(1.02).map(([a, b]) => [m.x + a, m.y + b * K]))}"/>`;
    bubble.style.setProperty('--c', m.c);
    bubble.innerHTML = `<header><h3 tabindex="-1">${m.title}</h3><button type="button" class="x" aria-label="Close">\u00d7</button></header><div class="in">${lines(m)}<p>${m.text}</p>${bill(m)}<button type="button" class="on">${last ? (end ? 'Start again' : 'Next step') : 'Next: ' + marks[n + 1].label}</button></div>`;
    bubble.hidden = false;
    bubble.querySelector('.x').onclick = () => { close(); tags.children[n].focus({ preventScroll: true }); };
    bubble.querySelector('.on').onclick = () => {
      if (!last) return show(n + 1, true);
      i = (i + 1) % steps.length; draw(true); show(0, true);
    };
    if (scroll.scrollWidth > scroll.clientWidth) pan(m.x);
    place();
    if (focus) bubble.querySelector('h3').focus({ preventScroll: true });
    const box = bubble.getBoundingClientRect();
    if (box.bottom > innerHeight || box.top < 0) bubble.scrollIntoView({ block: 'nearest' });
  }
  function place() {
    if (open < 0) return;
    const m = marks[open], u = tags.offsetWidth / VB.w, W = wrap.clientWidth;
    const ox = tags.getBoundingClientRect().left - wrap.getBoundingClientRect().left;
    const x = (m.x - VB.x) * u + ox, y = (m.y - VB.y) * u, bw = bubble.offsetWidth, bh = bubble.offsetHeight, gap = .5 * u + 16;
    const right = x + gap + bw <= W - 8, left = x - gap - bw >= 8;
    if (right || left) {
      // beside the hex, on the side with fewer labels
      const more = side => marks.filter(a => (a.x - m.x) * side > 0).length;
      const toRight = right && (!left || more(1) < more(-1) || (more(1) === more(-1) && m.x < 4.5));
      const top = Math.max(8, Math.min(y - bh / 2, wrap.clientHeight - bh * .8));
      bubble.dataset.at = toRight ? 'right' : 'left';
      bubble.style.left = (toRight ? x + gap : x - gap - bw) + 'px';
      bubble.style.top = top + 'px';
      bubble.style.setProperty('--tail', Math.max(20, Math.min(y - top, bh - 20)) + 'px');
    } else {
      const l = Math.max(8, Math.min(x - bw / 2, W - bw - 8));
      bubble.dataset.at = 'under';
      bubble.style.left = l + 'px';
      bubble.style.top = (m.foot - VB.y + K * .6) * u + (m.below ? 52 : 14) + 'px';
      bubble.style.setProperty('--tail', Math.max(20, Math.min(x - l, bw - 20)) + 'px');
    }
  }
  function close() {
    open = -1; bubble.hidden = true; ring.innerHTML = '';
    [...tags.children].forEach(b => b.setAttribute('aria-expanded', 'false'));
  }
  tags.onclick = e => { const n = [...tags.children].indexOf(e.target.closest('.tag')); if (n >= 0) n === open ? close() : show(n); };
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && open >= 0) { const n = open; close(); tags.children[n].focus({ preventScroll: true }); } });
  document.addEventListener('click', e => { if (open >= 0 && e.target.isConnected && !e.target.closest('#bubble,#tags')) close(); });
  scroll.addEventListener('scroll', place, { passive: true });
  addEventListener('resize', place);
  jump.innerHTML = steps.map((_, n) => `<button type="button" aria-label="Go to step ${n + 1} of ${steps.length}"></button>`).join('');
  jump.onclick = e => { const n = [...jump.children].indexOf(e.target.closest('button')); if (n >= 0) { i = n; draw(true); } };
  next.onclick = () => { i = (i + 1) % steps.length; draw(true); };
  back.onclick = () => { if (i) i--; draw(false); if (!i) next.focus(); };
  draw(false);
})();

// Try the load: one curve or two straights at a Vector of your choice
(() => {
  const root = document.getElementById('load'); if (!root) return;
  const SPEED = [220, 440, 660, 880, 1100, 1320], $ = s => root.querySelector(s);
  let v = 4, g = 3;
  $('.vs').innerHTML = SPEED.map((_, n) => `<button type="button">V${n + 1}</button>`).join('');
  $('.gs').innerHTML = '<i></i>'.repeat(9);
  function draw() {
    const cost = Math.floor(v / 2), out = g > 9;
    [...$('.vs').children].forEach((b, n) => b.setAttribute('aria-pressed', n + 1 === v));
    [...$('.gs').children].forEach((b, n) => { b.className = (n < g ? 'on' : '') + (n > 5 ? ' grey' : ''); });
    $('.speed').textContent = `${SPEED[v - 1]} km/h, ${v} step${v > 1 ? 's' : ''} in a round. ${cost ? `One curve costs ${cost} G.` : 'Curves are free.'}`;
    $('.state').textContent = out ? 'Blackout. Your frame is a Dead Stick until the end of the next round.' : g > 6 ? `${g} G, Greyout. You cannot increase your Vector.` : `${g} G. You are fine.`;
    $('.curve').textContent = out ? 'Start again' : 'Fly a curve';
    $('.straight').disabled = out || !g;
  }
  $('.vs').onclick = e => { const n = [...$('.vs').children].indexOf(e.target.closest('button')); if (n >= 0) { v = n + 1; draw(); } };
  $('.curve').onclick = () => { g = g > 9 ? 0 : g + Math.floor(v / 2); draw(); };
  $('.straight').onclick = () => { g = Math.max(0, g - 1); draw(); };
  draw();
})();
