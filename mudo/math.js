// 분수 계산과 문제 만들기 (화면과 무관한 순수 계산)
const M = (() => {
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  const lcm = (a, b) => a / gcd(a, b) * b;
  const F = (n, d) => ({ n, d });
  const red = f => { const g = gcd(f.n, f.d) || 1; return F(f.n / g, f.d / g); };
  const add = (a, b) => { const d = lcm(a.d, b.d); return F(a.n * d / a.d + b.n * d / b.d, d); };
  const sub = (a, b) => add(a, F(-b.n, b.d));
  const mul = (a, k) => F(a.n * k, a.d);
  const cmp = (a, b) => a.n * b.d - b.n * a.d;
  const eq = (a, b) => cmp(a, b) === 0;
  const val = f => f.n / f.d;
  const ONE = F(1, 1);
  const R = Math.random;
  const pick = a => a[Math.floor(R() * a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // 단계마다 보기 좋은 모양으로: 1단계는 분모를 그대로, 2·3단계는 약분
  const show = (f, lv, D) => lv === 1 ? F(f.n * D / f.d, D) : red(f);

  // 한 판에서 쓸 분모 묶음
  let lastKit = '';
  function kit(lv) {
    let k, t = 0;
    do {
      if (lv === 1) { const d = pick([5, 6, 7, 8, 9, 10, 11, 12]); k = { D: d, dens: [d] }; }
      else if (lv === 2) { const [q, D] = pick([[2, 6], [3, 6], [2, 8], [4, 8], [3, 9], [2, 10], [5, 10], [3, 12], [4, 12], [6, 12], [5, 15], [4, 16]]); k = { D, dens: [q, D] }; }
      else { const [a, b] = pick([[2, 3], [3, 4], [2, 5], [3, 5], [4, 6], [4, 5], [6, 8], [6, 9], [4, 10]]); const D = lcm(a, b); k = { D, dens: [a, b, D] }; }
    } while (k.dens.join() === lastKit && t++ < 9);
    lastKit = k.dens.join(); k.lv = lv;
    k.pool = [];
    for (const d of k.dens) for (let n = 1; n < d; n++) {
      if (lv === 3 && gcd(n, d) !== 1) continue;
      if (lv === 2 && d === k.D && gcd(n, d) !== 1 && n % 2 === 0 && d === 16) continue;
      k.pool.push(F(n, d));
    }
    return k;
  }
  const mixed = (cs, k) => k.lv === 1 || new Set(cs.map(c => c.d)).size > 1;
  // 카드 2~3장으로 rem을 만드는 방법 모두
  function ways(k, rem) {
    const P = k.pool, two = [], three = [], u = k.pool.map(c => c.n * k.D / c.d), r = rem.n * k.D / rem.d;
    for (let i = 0; i < P.length; i++) for (let j = i; j < P.length; j++) {
      const s = u[i] + u[j];
      if (s === r && mixed([P[i], P[j]], k)) two.push([P[i], P[j]]);
      if (s < r) for (let m = j; m < P.length; m++) if (s + u[m] === r && mixed([P[i], P[j], P[m]], k)) three.push([P[i], P[j], P[m]]);
    }
    // 3단계는 서로 다른 두 분모가 꼭 들어가게
    const good = a => k.lv < 3 ? a : (g => g.length ? g : a)(a.filter(w => w.some(c => c.d === k.dens[0]) && w.some(c => c.d === k.dens[1])));
    return { two: good(two), three: good(three) };
  }
  // 상대의 시작 자리: 2장 이상으로 딱 맞게 밀 수 있는 곳
  function startPos(k) {
    const c = [];
    for (let n = 1; n < k.D; n++) {
      const v = n / k.D; if (v < .14 || v > .62) continue;
      if (ways(k, F(k.D - n, k.D)).two.length) c.push(n);
    }
    return show(F(pick(c), k.D), k.lv, k.D);
  }
  const myPos = k => show(F(Math.max(1, Math.round(k.D * pick([.15, .25, .34]))), k.D), k.lv, k.D);
  function hand(k, f, ki) {
    const rem = red(sub(ONE, f)), w = ways(k, rem);
    let sol = R() < .3 && w.three.length ? pick(w.three) : w.two.length ? pick(w.two) : w.three.length ? pick(w.three) : [k.lv === 1 ? show(rem, 1, k.D) : rem];
    const h = sol.slice(); let chance = false;
    if (ki >= 1 && h.length < 3 && R() < .55) { // ×2 배기 찬스
      const o = [];
      for (const a of k.pool) for (const b of k.pool) if (eq(add(mul(a, 2), b), rem) && !eq(a, b)) o.push([a, b]);
      if (o.length) { h.push(...pick(o)); chance = true; }
    }
    const rest = shuffle(k.pool.filter(c => !eq(c, rem)));
    for (const same of [false, true]) for (const c of rest) { if (h.length >= 6) break; if (same || !h.some(x => eq(x, c))) h.push(c); }
    while (h.length < 6) h.push(pick(k.pool));
    return { cards: shuffle(h.slice(0, 6)), sol, rem, chance };
  }
  // 공통분모 보기 4개 (공배수면 모두 정답)
  function denOptions(dens) {
    const L = dens.reduce(lcm), P = dens.reduce((a, b) => a * b), S = dens.reduce((a, b) => a + b);
    const o = [L]; if (P !== L && P <= 80) o.push(P);
    for (const x of shuffle([S, Math.max(...dens), L + 1, L - 1, Math.min(...dens) + L, L + 2])) if (o.length < 4 && x > 1 && !o.includes(x) && dens.some(d => x % d)) o.push(x);
    return { L, opts: o.sort((a, b) => a - b) };
  }
  // 보기 3개 만들기
  function choices(ans, bad, k) {
    const o = [ans];
    const push = f => { if (o.length < 3 && f.n > 0 && f.d > 0 && !o.some(x => eq(x, f))) o.push(f); };
    bad.forEach(push);
    for (const s of shuffle([1, -1, 2, -2, 3])) push(show(F(ans.n * k.D / ans.d + s, k.D), k.lv, k.D));
    return shuffle(o);
  }
  // 상대 차례의 막기 문제
  function defence(kind, k, p) {
    const D = k.D, pu = p.n * D / p.d, S = u => show(F(u, D), k.lv, D);
    const maxA = Math.max(1, Math.min(D - pu, Math.round(D * .45)));
    let a = S(1 + Math.floor(R() * maxA));
    if (k.lv > 1) { const c = k.pool.filter(x => x.d !== p.d && x.n * D / x.d <= Math.max(maxA, D / k.dens[0])&& x.n * D / x.d <= D - pu); if (c.length) a = pick(c); }
    if (kind === 'where') { const ans = S(pu + a.n * D / a.d); return { a, ans, x: p, y: a, op: '+', opts: choices(ans, [F(p.n + a.n, p.d + a.d), S(Math.abs(pu - a.n * D / a.d))], k) }; }
    if (kind === 'double') {
      let b, c, t = 0; do { b = pick(k.pool); c = pick(k.pool); } while (t++ < 200 && (val(b) + val(c) > .95 || (k.lv > 1 && b.d === c.d)));
      const ans = S(b.n * D / b.d + c.n * D / c.d); return { a, ans, x: b, y: c, op: '+', opts: choices(ans, [F(b.n + c.n, b.d + c.d)], k) };
    }
    if (kind === 'clash') {
      let b, c, t = 0; do { b = pick(k.pool); c = pick(k.pool); } while (t++ < 300 && (cmp(b, c) <= 0 || (k.lv > 1 && b.d === c.d)));
      const ans = S(b.n * D / b.d - c.n * D / c.d); return { a, ans, x: b, y: c, op: '−', opts: choices(ans, [b.d !== c.d ? F(Math.abs(b.n - c.n) || 1, Math.abs(b.d - c.d) || 1) : S(b.n * D / b.d + c.n * D / c.d)].filter(z => val(z) < 1), k) };
    }
    // clone: 1단계는 1−a, 그 뒤는 크기가 같은 분수
    if (k.lv === 1) { const t = 1 + Math.floor(R() * (D - 1)), x = F(t, D), ans = F(D - t, D); return { a, ans, x: ONE, y: x, op: '−', opts: choices(ans, [], k) }; }
    const base = red(pick(k.pool)), m = pick([2, 3, 4]), ans = F(base.n * m, base.d * m);
    return { a, ans, x: base, op: '=', opts: shuffle([ans, F(base.n + m, base.d + m), F(base.n * m + (base.n * m + 1 < base.d * m ? 1 : -1), base.d * m)].filter((f, i, A) => i === 0 || !eq(f, base))), m };
  }
  /* ---------- 새 경기용 문제 ---------- */
  function kit2(lv) { const o = { 1: [[8], [9], [10], [12]], 2: [[4, 8], [2, 8], [5, 10], [3, 9], [3, 12], [6, 12], [4, 12]], 3: [[3, 4, 12], [4, 6, 12], [2, 5, 10], [4, 5, 20], [6, 9, 18], [4, 10, 20]] }[lv]; let d; do d = pick(o); while (d.join() === lastKit); lastKit = d.join(); const D = d[d.length - 1], k = { D, dens: d, lv, pool: [] }; for (const q of d) for (let n = 1; n < q; n++) if (lv === 1 || q !== D || gcd(n, q) === 1 || lv === 2) k.pool.push(F(n, q)); return k; }
  const U = (u, k) => show(F(u, k.D), k.lv, k.D), units = (f, k) => f.n * k.D / f.d;
  const rnd = (a, b) => a + Math.floor(R() * (b - a + 1));
  // 주먹: 여섯 과녁 가운데 맞는 세 개
  function punch(k) {
    if (k.lv === 1) { const g = R() < .5, t = g ? rnd(2, k.D - 4) : rnd(4, k.D - 2), all = [...Array(k.D - 1)].map((_, i) => i + 1), ok = shuffle(all.filter(n => g ? n > t : n < t)).slice(0, 3), no = shuffle(all.filter(n => g ? n <= t : n >= t)); while (no.length < 3) no.push(pick(no)); return { t: F(t, k.D), kind: g ? 'gt' : 'lt', items: shuffle([...ok.map(n => ({ f: F(n, k.D), ok: 1 })), ...no.slice(0, 3).map(n => ({ f: F(n, k.D), ok: 0 }))]) }; }
    if (R() < .5) { const b = pick(k.lv === 2 ? [F(1, 2), F(1, 3), F(2, 3), F(1, 4), F(3, 4)] : [F(2, 3), F(3, 4), F(2, 5), F(3, 5), F(5, 6)]), ok = shuffle([2, 3, 4, 5]).slice(0, 3).map(m => F(b.n * m, b.d * m)), no = []; while (no.length < 3) { const m = rnd(2, 5), f = F(b.n * m + pick([-1, 1]), b.d * m); if (f.n > 0 && f.n < f.d && !eq(f, b) && !no.some(x => x.n === f.n && x.d === f.d)) no.push(f); } return { t: b, kind: 'eq', items: shuffle([...ok.map(f => ({ f, ok: 1 })), ...no.map(f => ({ f, ok: 0 }))]) }; }
    const t = pick(k.lv === 2 ? [F(1, 2)] : [F(1, 2), F(2, 3), F(1, 3)]), P = []; for (let d = 3; d <= 10; d++) for (let n = 1; n < d; n++) if (gcd(n, d) === 1 && Math.abs(n / d - val(t)) > .06) P.push(F(n, d)); const g = R() < .5, ok = shuffle(P.filter(f => (cmp(f, t) > 0) === g)).slice(0, 3), no = shuffle(P.filter(f => (cmp(f, t) > 0) !== g)).slice(0, 3); return { t, kind: g ? 'gt' : 'lt', items: shuffle([...ok.map(f => ({ f, ok: 1 })), ...no.map(f => ({ f, ok: 0 }))]) };
  }
  const kick = k => ({ t: pick(k.pool.filter(f => val(f) > .15 && val(f) < .9)), ticks: k.lv === 1 ? k.D : k.lv === 2 ? k.dens[0] : 2 });
  // 박치기: 가장 큰 분수 고르기
  function head(k) { const P = k.pool.filter(f => val(f) <= .42 && val(f) >= .08); let a, t = 0; do a = shuffle(P).slice(0, 3); while (t++ < 200 && (a.some((x, i) => a.some((y, j) => i < j && eq(x, y))) || (k.lv > 1 && new Set(a.map(x => x.d)).size < 2))); while (a.length < 3) a.push(U(a.length, k)); return { items: a, best: a.reduce((x, y) => cmp(x, y) >= 0 ? x : y) }; }
  // 장풍: 남은 체력을 딱 맞출 수 있으면 꼭 그 카드를 넣는다
  function hand2(k, left) {
    const P = { ...k, pool: k.pool.filter(f => val(f) <= .5) }, rem = F(left, k.D), w = ways(P, rem), s = [...w.two, ...w.three], h = s.length ? pick(s).slice() : []; const rest = shuffle(P.pool);
    for (const same of [0, 1]) for (const c of rest) { if (h.length >= 6) break; if (same || !h.some(x => eq(x, c))) h.push(c); } while (h.length < 6) h.push(pick(P.pool)); return { cards: shuffle(h), can: s.length > 0 };
  }
  // 막기: 남은 체력 − 공격
  function left(k, hp, cap = .3) { const mx = Math.max(1, Math.min(hp, Math.round(k.D * cap))); let a = U(rnd(1, mx), k); const c = k.lv > 1 ? k.pool.filter(x => x.d !== k.D && units(x, k) <= mx) : []; if (c.length && R() < .8) a = pick(c); const x = hp === k.D ? ONE : U(hp, k), au = units(a, k), ans = U(hp - au, k); if (hp - au <= 0) { const b = U(Math.max(1, hp - 1), k); if (hp > 1) return left(k, hp, (hp - 1) / k.D); return defence('double', k, F(1, k.D)); } return { a, ans, x, y: a, op: '−', opts: choices(ans, [x === ONE ? F(au, k.D) : F(Math.abs(x.n - a.n) || 1, Math.abs(x.d - a.d) || x.d)].filter(z => val(z) < 1), k) }; }
  // 악당 문제: 가려진 분자 찾기, 1 채우기, 가장 작은 분수
  function ink(k) { let x, y, u, t = 0; do { x = pick(k.lv === 1 ? k.pool : k.pool.filter(f => f.d === k.D || R() < .3)); y = pick(k.pool); u = units(x, k) + units(y, k); } while (t++ < 400 && (u >= k.D || (k.lv > 1 && x.d === y.d))); const c = F(u, k.D), o = [x.n]; for (const n of shuffle([x.n + 1, x.n - 1, x.n + 2, Math.abs(c.n - y.n), x.n + 3])) if (o.length < 3 && n > 0 && !o.includes(n)) o.push(n); return { x, y, c, ans: String(x.n), opts: shuffle(o).map(String) }; }
  function fill(k) { const x = pick(k.pool), ans = F(x.d - x.n, x.d); return { x, ans, opts: choices(ans, [U(units(x, k) === k.D / 2 ? 1 : units(x, k), k)], k) }; }
  function small(k) { const q = head(k); return { items: q.items, best: q.items.reduce((x, y) => cmp(x, y) <= 0 ? x : y) }; }
  const cap = (q, k, hp, c = .3) => { const u = Math.max(1, Math.min(hp, units(q.a, k), Math.round(k.D * c))); q.dmg = u; return q; };
  // 필살기: 다른 단원 문제
  const ULT = {
    angle(lv) { return { t: rnd(2, 16) * 10 + (lv > 1 ? pick([0, 5]) : 0) }; },
    area(lv) { const a = lv === 1 ? rnd(3, 9) : lv === 2 ? rnd(6, 12) : rnd(11, 19), b = rnd(3, 9); return { a, b, ans: a * b }; },
    multi(lv) { const n = lv === 3 ? pick([[2, 3], [3, 4], [4, 6], [2, 5], [6, 9]]) : [pick(lv === 1 ? [3, 4, 6] : [6, 7, 8, 9])], L = n.reduce(lcm), ok = shuffle([...Array(9)].map((_, i) => L * (i + 1))).slice(0, 4), no = []; while (no.length < 5) { const x = lv === 3 ? pick(n) * rnd(2, 14) : pick(ok) + pick([-2, -1, 1, 2]); if (x > 1 && x % L && !no.includes(x)) no.push(x); } return { n, L, items: shuffle([...ok.map(v => ({ v, ok: 1 })), ...no.map(v => ({ v, ok: 0 }))]) }; },
    mul(lv) { const a = lv === 1 ? rnd(12, 48) : lv === 2 ? rnd(112, 398) : rnd(13, 39), b = lv === 3 ? rnd(11, 24) : rnd(3, 8); return { a, b, ans: a * b }; },
    dec(lv) { const o = []; while (o.length < 3) { const d = pick(lv === 1 ? [10] : lv === 2 ? [2, 5, 10, 4] : [4, 5, 20, 25, 8]), n = rnd(1, d - 1), f = F(n, d), s = x => String(+x.toFixed(3)); if (gcd(n, d) !== 1 && lv > 1 || o.some(q => eq(q.f, f))) continue; const an = s(n / d), op = [an]; for (const w of shuffle([s(n / 10 + d / 100), s(n / d / 10), s((d - n) / d), s(n / d + .1), s(n / d + .05), s(+('0.' + d))])) if (op.length < 3 && !op.includes(w) && +w > 0 && +w < 1) op.push(w); o.push({ f, ans: an, opts: shuffle(op) }); } return { q: o }; }
  };
  // 새 필살기 열한 가지
  const pad2 = n => String(n).padStart(2, '0'), uniq = (ans, bad) => { const o = [ans]; for (const b of bad) if (o.length < 3 && !o.includes(b)) o.push(b); return shuffle(o); };
  Object.assign(ULT, {
    clock(lv) { const h = rnd(1, 12), mi = rnd(0, 11) * 5, T = (H, x) => { const t = ((H % 12) * 60 + x + 720) % 720, q = Math.floor(t / 60) || 12; return `${q}시 ${t % 60 ? t % 60 + '분' : '정각'}`; }, ad = lv === 1 ? 0 : pick(lv === 2 ? [10, 15, 20, 30] : [35, 40, 45, 50, 75]); const ans = T(h, mi + ad); return { h, mi, ad, ans, opts: uniq(ans, shuffle([T(h + 1, mi + ad), T(h, mi + ad + 5), T(h, mi + ad - 5), T(h - 1, mi + ad), T(h, mi + ad + 10)])) }; },
    tri(lv) { const st = lv === 1 ? 10 : 5; if (lv === 3) { let a, b, c, d; do { a = rnd(10, 24) * 5; b = rnd(10, 24) * 5; c = rnd(10, 24) * 5; d = 360 - a - b - c; } while (d < 40 || d > 150); return { a: [a, b, c], ans: d, sum: 360 }; } let a, b; do { a = rnd(3, 11) * 10 + (st === 5 ? pick([0, 5]) : 0); b = rnd(3, 11) * 10 + (st === 5 ? pick([0, 5]) : 0); } while (a + b > 150 || a + b < 70); return { a: [a, b], ans: 180 - a - b, sum: 180 }; },
    peri(lv) { if (lv > 1 && R() < .5) { const n = rnd(3, 8), s = rnd(4, lv === 3 ? 25 : 12); return { n, s, ans: n * s }; } const a = rnd(5, lv === 1 ? 12 : 25), b = rnd(3, lv === 1 ? 9 : 16); return { a, b, ans: 2 * (a + b) }; },
    avg(lv) { const n = lv === 1 ? 3 : lv === 2 ? 4 : 5, m = rnd(6, lv === 1 ? 14 : 40); let v; do { v = [...Array(n - 1)].map(() => m + rnd(-5, 5)); v.push(m * n - v.reduce((a, b) => a + b)); } while (v[n - 1] < 1 || v[n - 1] > m + 9 || v[n - 1] < m - 9 || new Set(v).size < 2); return { v: shuffle(v), ans: m }; },
    round(lv) { const p = lv === 1 ? pick([10, 100]) : lv === 2 ? pick([100, 1000]) : pick([1000, 10000]), x = rnd(p * 1.2, p * (p === 10 ? 90 : 9.4)); if (x % p === 0) return ULT.round(lv); const ans = Math.round(x / p) * p, lo = Math.floor(x / p) * p, hi = lo + p; return { x, p, nm: { 10: '십', 100: '백', 1000: '천', 10000: '만' }[p], ans: String(ans), opts: uniq(String(ans), [String(ans === lo ? hi : lo), String(Math.round(x / (p / 10)) * (p / 10)), String(hi + p)]) }; },
    div(lv) { const b = lv === 3 ? rnd(12, 28) : rnd(3, 9), q = lv === 1 ? rnd(11, 24) : lv === 2 ? rnd(32, 98) : rnd(12, 36); return { a: b * q, b, ans: q }; },
    big(lv) { const s = new Set(); const u = lv === 1 ? 5 : lv === 2 ? 8 : 12, base = rnd(11, 89); while (s.size < 3) { let d = String(base); while (d.length < u) d += rnd(0, 9); if (R() < .3) d = d.slice(0, 2) + String((+d[2] + 1) % 10) + d.slice(3); s.add(+d); } const say = n => { const J = Math.floor(n / 1e8), W_ = Math.floor(n % 1e8 / 1e4), r = n % 1e4; return [J && J + '억', W_ && W_ + '만', r && String(r)].filter(Boolean).join(' '); }, v = [...s]; return { v, opts: v.map(say), ans: say(Math.max(...v)) }; },
    factor(lv) { const n = pick(lv === 1 ? [12, 16, 18, 20] : [24, 30, 36, 40, 42]), n2 = lv === 3 ? pick([[24, 36], [18, 30], [20, 30], [16, 40], [12, 42]]) : [n], g = n2.reduce((a, b) => gcd(a, b)), ok = shuffle([...Array(g)].map((_, i) => i + 1).filter(x => g % x === 0)).slice(0, 4), no = []; while (no.length < 9 - ok.length) { const x = rnd(2, Math.max(...n2)); if (g % x && !no.includes(x)) no.push(x); } return { n: n2, items: shuffle([...ok.map(v => ({ v, ok: 1 })), ...no.map(v => ({ v, ok: 0 }))]), cnt: ok.length }; },
    vol(lv) { const a = rnd(2, lv === 1 ? 5 : 9), b = rnd(2, lv === 1 ? 5 : 8), c = rnd(2, lv === 3 ? 9 : 5); return { a, b, c, ans: a * b * c }; },
    ratio(lv) { const d = pick(lv === 1 ? [10, 100] : lv === 2 ? [2, 4, 5, 20] : [20, 25, 40, 8]), n = rnd(1, d - 1), v = +(n / d * 100).toFixed(2), P = x => +x.toFixed(2) + '%'; return { f: F(n, d), ans: P(v), opts: uniq(P(v), shuffle([P(100 - v), P(v / 10), P(n), P(d), P(v + 10)]).filter(x => x !== '0%')) }; },
    pattern(lv) { const k = lv === 1 ? 0 : lv === 2 ? pick([0, 1]) : pick([1, 2, 3]), a = rnd(2, 9), d = rnd(3, 9); let v = [a]; for (let i = 1; i < 6; i++) v.push(k === 0 ? v[i - 1] + d : k === 1 ? v[i - 1] + d - 2 + i : k === 2 ? v[i - 1] * 2 : i % 2 ? v[i - 1] + d : v[i - 1] - 2); return { v: v.slice(0, 5), ans: v[5] }; }
  });
  return { ink, fill, small, kit2, U, units, punch, kick, head, hand2, left, cap, ULT, rnd, F, gcd, lcm, red, add, sub, mul, cmp, eq, val, ONE, pick, shuffle, show, kit, ways, startPos, myPos, hand, denOptions, defence };
})();
if (typeof module !== 'undefined') module.exports = M;
