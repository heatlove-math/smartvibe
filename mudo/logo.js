// 제목 로고: 글자를 휘고 깎아 칼날 같은 입체 글자로 그린다
const LOGO = (() => {
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
  const FONT = s => `400 ${s}px Paperlogy, sans-serif`;
  // 글자 한 줄을 바깥쪽이 큰 활 모양으로 휜 가림판으로 만든다
  function word(W, H, text, size, cx, base, o) {
    const [c, x] = mk(W, H); x.font = FONT(size); x.textBaseline = 'alphabetic'; const ws = [...text].map(t => x.measureText(t).width * o.tight), tot = ws.reduce((a, b) => a + b, 0); let px = cx - tot / 2; [...text].forEach((t, i) => { x.save(); x.translate(px, base + (o.dy?.[i] || 0)); x.scale(1, o.sy?.[i] || 1); x.fillText(t, 0, 0); x.lineWidth = o.fat; x.lineJoin = 'miter'; x.strokeText(t, 0, 0); x.restore(); px += ws[i]; });
    const [d, y] = mk(W, H), L = cx - tot / 2, mid = base - size * .38; for (let i = 0; i < W; i += 2) { const u = Math.max(-1.25, Math.min(1.25, (i - cx) / (tot / 2))), k = 1 + o.bow * Math.abs(u) ** 1.7 + o.per * u; y.drawImage(c, i, 0, 2, H, i, mid * (1 - k) + o.lift * u, 2, H * k); }
    const [e, z] = mk(W, H); z.setTransform(1, 0, -o.skew, 1, o.skew * base, 0); z.drawImage(d, 0, 0); return [e, L, tot];
  }
  const tint = (m, f) => { const [c, x] = mk(m.width, m.height); x.drawImage(m, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = typeof f === 'function' ? f(x) : f; x.fillRect(0, 0, c.width, c.height); return c; };
  const grow = (m, r, n = 28) => { const [c, x] = mk(m.width, m.height); for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; x.drawImage(m, Math.cos(a) * r, Math.sin(a) * r); } x.drawImage(m, 0, 0); return c; };
  const poly = (x, P) => { x.beginPath(); P.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); x.fill(); };
  function draw() {
    const W = 1280, H = 790, [out, X] = mk(W, H);
    // 뒤에 깔리는 붓 자국과 불꽃 갈래
    const rnd = (s => () => (s = s * 16807 % 2147483647) / 2147483647)(77);
    const [bg, B] = mk(W, H); B.fillStyle = '#fff'; const stroke = (x0, y0, x1, y1, w, n) => { for (let i = 0; i < n; i++) { const t = (i / n - .5) * 2, q = w * t, a = rnd() * 90, b = rnd() * 150, th = w / n * (1.3 + rnd() * 2.2) * (1 - Math.abs(t) * .35); const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy), nx = -dy / l, ny = dx / l; B.beginPath(); B.moveTo(x0 + nx * q + dx / l * a, y0 + ny * q + dy / l * a); B.quadraticCurveTo((x0 + x1) / 2 + nx * (q + 16), (y0 + y1) / 2 + ny * (q + 16), x1 + nx * q * .55 - dx / l * b, y1 + ny * q * .55 - dy / l * b); B.lineWidth = th; B.strokeStyle = '#fff'; B.lineCap = 'round'; B.stroke(); } };
    stroke(-10, 560, 1290, 300, 215, 62); stroke(60, 270, 1150, 90, 130, 40); for (let i = 0; i < 46; i++) { const a = rnd() * 6.28, d = 330 + rnd() * 290; B.beginPath(); B.ellipse(640 + Math.cos(a) * d, 390 + Math.sin(a) * d * .5, 2 + rnd() * 9, 2 + rnd() * 5, a, 0, 7); B.fill(); }
    X.globalAlpha = .94; X.drawImage(tint(grow(bg, 5, 12), '#1a0b22'), 0, 8); X.globalAlpha = 1; X.drawImage(tint(bg, x => { const g = x.createLinearGradient(0, 0, W, 0); g.addColorStop(0, '#7a0d1c'); g.addColorStop(.5, '#d2261d'); g.addColorStop(1, '#ff7a1f'); return g; }), 0, 0);
    // 글자 가림판 둘
    const [a] = word(W, H, '십이지', 225, 540, 285, { tight: 1.0, fat: 1, bow: .1, per: -.08, lift: -10, skew: .2 }), [b] = word(W, H, '무도대회', 305, 640, 592, { tight: 1.0, fat: 1, bow: .16, per: .05, lift: -14, skew: .2 });
    for (const [m, P] of [[a, []], [b, [[[330, 676], [1010, 664], [1276, 566], [1060, 690], [700, 704]], [[196, 676], [310, 674], [300, 698], [20, 742]]]]]) { const x = m.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = '#000'; P.forEach(q => poly(x, q)); }
    const word3 = (m, y0, y1, C, dep) => {
      // 비스듬히 베인 자국: 위아래를 조금 어긋나게 한다
      const [k, K] = mk(W, H), cut = y => [[-20, y + 74], [W + 20, y - 74]], ym = (y0 + y1) / 2 + 4, [p, q] = cut(ym), half = (up, dx) => { K.save(); K.beginPath(); K.moveTo(p[0], p[1] + (up ? -3 : 3)); K.lineTo(q[0], q[1] + (up ? -3 : 3)); K.lineTo(W + 20, up ? -20 : H + 20); K.lineTo(-20, up ? -20 : H + 20); K.clip(); K.drawImage(m, dx, 0); K.restore(); }; K.drawImage(m, 0, 0); half(true, 0);
      const ink = tint(grow(k, 15, 40), '#160820'), rim = tint(grow(k, 6.5, 32), x => { const g = x.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#fff6cf'); g.addColorStop(.5, '#e9930f'); g.addColorStop(1, '#ffe08a'); return g; });
      X.shadowColor = 'rgba(255,150,30,.75)'; X.shadowBlur = 34; X.drawImage(ink, 0, 0); X.shadowBlur = 0; for (let i = dep; i > 0; i--) X.drawImage(ink, -i * .55, i); const side = tint(grow(k, 7, 24), C.side); for (let i = dep - 6; i > 0; i--) X.drawImage(side, -i * .55, i); X.drawImage(tint(grow(k, 9, 32), '#4a0f12'), 0, 0); X.drawImage(rim, 0, 0); X.drawImage(tint(grow(k, 2, 16), C.line), 0, 0);
      // 금속처럼 위아래가 뚜렷이 갈리는 빛
      const face = tint(k, x => { const g = x.createLinearGradient(0, y0, 0, y1); C.face.forEach(([s, c]) => g.addColorStop(s, c)); return g; }), F = face.getContext('2d'); F.globalCompositeOperation = 'source-atop'; F.fillStyle = 'rgba(255,255,255,.34)'; for (let i = 0; i < 9; i++) { const sx = i * 160 - 40; poly(F, [[sx, y1 + 20], [sx + 34, y1 + 20], [sx + 34 + (y1 - y0) * .8, y0 - 20], [sx + (y1 - y0) * .8, y0 - 20]]); }
      const hi = tint(k, 'rgba(255,255,255,.95)'), J = hi.getContext('2d'); J.globalCompositeOperation = 'destination-out'; J.drawImage(k, 3.5, 4.5); const sh = tint(k, C.dark), U = sh.getContext('2d'); U.globalCompositeOperation = 'destination-out'; U.drawImage(k, -4, -5); X.drawImage(face, 0, 0); X.drawImage(sh, 0, 0); X.drawImage(hi, 0, 0);
      // 베인 자리에서 새는 빛
      X.save(); X.globalCompositeOperation = 'lighter'; const [g, G] = mk(W, H); G.strokeStyle = C.glow; G.lineWidth = 3; G.shadowColor = C.glow; G.shadowBlur = 12; G.beginPath(); G.moveTo(...p); G.lineTo(...q); G.stroke(); G.globalCompositeOperation = 'destination-in'; G.drawImage(grow(k, 9, 20), 0, 0); X.drawImage(g, 0, 0); X.restore(); return k;
    };
    const k1 = word3(a, 95, 300, { side: '#33507e', line: '#0e1c3a', dark: 'rgba(20,40,90,.55)', glow: '#7fe8ff', face: [[0, '#ffffff'], [.42, '#dcefff'], [.5, '#7fb2e6'], [.56, '#f4fbff'], [1, '#9cc4ee']] }, 20), k2 = word3(b, 330, 640, { side: '#8c1a12', line: '#5a1208', dark: 'rgba(150,40,0,.55)', glow: '#fff3a0', face: [[0, '#fffbe0'], [.3, '#ffe14a'], [.5, '#ff9d14'], [.54, '#fff0a0'], [.75, '#ffb322'], [1, '#ee4a12']] }, 28);
    // 번쩍임
    X.globalCompositeOperation = 'lighter'; for (const [x, y, s] of [[846, 92, 84], [196, 352, 66], [1180, 268, 100], [700, 330, 44]]) { const g = X.createRadialGradient(x, y, 0, x, y, s * .55); g.addColorStop(0, 'rgba(255,240,190,.95)'); g.addColorStop(1, 'rgba(255,190,80,0)'); X.fillStyle = g; X.fillRect(x - s, y - s, s * 2, s * 2); X.fillStyle = '#fff'; for (const r of [0, Math.PI / 2]) { X.save(); X.translate(x, y); X.rotate(r + .2); X.beginPath(); X.moveTo(-s, 0); X.quadraticCurveTo(0, 0, 0, s * .07); X.quadraticCurveTo(0, 0, s, 0); X.quadraticCurveTo(0, 0, 0, -s * .07); X.quadraticCurveTo(0, 0, -s, 0); X.fill(); X.restore(); } }
    const [mask, Q] = mk(W / 2, H / 2); Q.drawImage(k1, 0, 0, W / 2, H / 2); Q.drawImage(k2, 0, 0, W / 2, H / 2); return { cv: out, mask: mask.toDataURL() };
  }
  let made = null; return { get: () => made ??= draw() };
})();
