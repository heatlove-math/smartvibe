// 3D 엔진: 그리기, 재질, 입자, 카메라, 시간
const W = (() => {
  const T = THREE, V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
  const { sin, cos, PI, min, max, abs, random } = Math;
  const rnd = (a, b) => a + random() * (b - a);
  const ease = { out: t => 1 - (1 - t) ** 3, in: t => t * t * t, io: t => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2, lin: t => t };

  /* ---------- 렌더러 ---------- */
  const cv = document.getElementById('gl');
  const ren = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' });
  ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFShadowMap;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(42, 1, .1, 400);
  scene.fog = new T.Fog(0xf7b08a, 40, 150);
  let comp, bloom, quality = 2, vw = 1, vh = 1;
  const U = { t: { value: 0 }, cheer: { value: .15 } };

  /* ---------- 재질 ---------- */
  const grad = new T.DataTexture(new Uint8Array([110, 175, 255, 255].flatMap(v => [v, v, v, 255])), 4, 1);
  grad.minFilter = grad.magFilter = T.NearestFilter; grad.needsUpdate = true;
  const toon = (c, o = {}) => new T.MeshToonMaterial({ color: c, gradientMap: grad, ...o });
  const outline = (w = .02, c = 0x2b1526) => { const m = new T.MeshBasicMaterial({ color: c, side: T.BackSide }); m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', `vec3 transformed = position + normalize(normal)*${w.toFixed(4)};`); }; m.customProgramCacheKey = () => 'ol' + w; return m; };
  const OL = outline(.02);
  const cap = (r, l) => new T.CapsuleGeometry(r, l, 6, 14);
  // 모든 캐릭터 재질에 가장자리 빛을 더해 입체감을 살린다
  const rim = (m, c = 0xffe2c4, k = .5) => { m.onBeforeCompile = s => { s.uniforms.rC = { value: new T.Color(c).multiplyScalar(k) }; s.fragmentShader = 'uniform vec3 rC;\n' + s.fragmentShader.replace('#include <opaque_fragment>', 'float rm=pow(1.-clamp(dot(normalize(normal),normalize(vViewPosition)),0.,1.),2.6);outgoingLight+=rC*rm*(.35+.65*clamp(normal.y*.5+.5,0.,1.));\n#include <opaque_fragment>'); }; m.customProgramCacheKey = () => 'rim'; return m; };
  const G = { sph: new T.SphereGeometry(1, 28, 20), lo: new T.SphereGeometry(1, 14, 10), box: new T.BoxGeometry(1, 1, 1), tor: new T.TorusGeometry(1, .22, 10, 28) };
  const pickA = a => a[Math.floor(random() * a.length)];
  function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw(x, w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; t.redraw = d => { x.clearRect(0, 0, w, h); d(x, w, h); t.needsUpdate = true; }; return t; }

  /* ---------- 빛 ---------- */
  const hemi = new T.HemisphereLight(0xfff0e0, 0x8a6aa8, 1.2); scene.add(hemi);
  const sun = new T.DirectionalLight(0xfff1d6, 1.95); sun.position.set(-7, 14, 9); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 40 }); sun.shadow.bias = -.001; sun.shadow.normalBias = .03; scene.add(sun);

  /* ---------- 부품 합치기: 수백 개 부품을 한 덩어리로 ---------- */
  const m4 = new T.Matrix4(), qq = new T.Quaternion(), ee = new T.Euler();
  class Build {
    constructor() { this.k = {}; }
    // o: p 위치, r 회전, s 크기, k 재질 종류, ol 윤곽선, ao 아래쪽 그늘, col(x,y,z,nx,ny,nz)->색
    add(geo, color, o = {}) {
      let g = geo.clone(); if (!g.index) g.setIndex([...Array(g.attributes.position.count).keys()]);
      const s = o.s === undefined ? [1, 1, 1] : Array.isArray(o.s) ? o.s : [o.s, o.s, o.s];
      if (o.f) { o.f(g.attributes.position); g.computeVertexNormals(); }
      g.applyMatrix4(m4.compose(V(...(o.p || [0, 0, 0])), qq.setFromEuler(ee.set(...(o.r || [0, 0, 0]))), V(...s)));
      if (s[0] * s[1] * s[2] < 0) { const I = g.index.array; for (let i = 0; i < I.length; i += 3) { const t = I[i]; I[i] = I[i + 2]; I[i + 2] = t; } }
      if (o.m) g.applyMatrix4(o.m);
      const P = g.attributes.position, N = g.attributes.normal, n = P.count, C = new Float32Array(n * 3), c = new T.Color(color), c2 = new T.Color(); g.computeBoundingBox(); if (this.keep && !this.keep((g.boundingBox.min.x + g.boundingBox.max.x) / 2)) { g.dispose(); return this; } const alt = this.map && new T.Color(this.map[color] ?? color), all = this.side === 'all'; const y0 = g.boundingBox.min.y, yh = g.boundingBox.max.y - y0 || 1, ao = o.ao ?? .2;
      for (let i = 0; i < n; i++) { if (o.col) c.set(o.col(P.getX(i), P.getY(i), P.getZ(i), N.getX(i), N.getY(i), N.getZ(i))); c2.copy(alt && !o.col && (all || P.getX(i) < -.004) ? alt : c).multiplyScalar(1 - ao * (1 - (P.getY(i) - y0) / yh)); C.set([c2.r, c2.g, c2.b], i * 3); }
      const k = o.k || 'body'; (this.k[k] ??= []).push({ P: P.array, N: N.array, C, I: g.index.array, n, ol: o.ol !== false }); g.dispose(); return this;
    }
    static merge(L, col) { let n = 0, m = 0; L.forEach(q => { n += q.n; m += q.I.length; }); const P = new Float32Array(n * 3), N = new Float32Array(n * 3), C = col && new Float32Array(n * 3), I = new Uint32Array(m); let a = 0, b = 0; for (const q of L) { P.set(q.P, a * 3); N.set(q.N, a * 3); if (C) C.set(q.C, a * 3); for (let i = 0; i < q.I.length; i++) I[b + i] = q.I[i] + a; a += q.n; b += q.I.length; } const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(N, 3)); if (C) g.setAttribute('color', new T.BufferAttribute(C, 3)); g.setIndex(new T.BufferAttribute(I, 1)); return g; }
    into(par, mats, ol = OL, shadow = true) { for (const k in this.k) { const L = this.k[k], m = new T.Mesh(Build.merge(L, true), mats[k]); m.castShadow = shadow; m.userData.own = 1; par.add(m); const O = L.filter(q => q.ol); if (ol && O.length) { const e = new T.Mesh(Build.merge(O), ol); e.userData.own = 1; par.add(e); } } return par; }
  }
  // 가늘어지는 곡선(머리카락, 꼬리, 뿔)
  function lock(pts, r, o = {}) { const c = new T.CatmullRomCurve3(pts.map(p => V(...p))), S = o.seg || 12, K = 8, g = new T.TubeGeometry(c, S, r, K), P = g.attributes.position, q = V(); for (let i = 0; i <= S; i++) { c.getPointAt(i / S, q); const t = i / S, k = o.w ? o.w(t) : Math.sqrt(max(0, 1 - t ** 1.7)); for (let j = 0; j <= K; j++) { const n = i * (K + 1) + j; P.setXYZ(n, q.x + (P.getX(n) - q.x) * k * (o.fx ?? 1), q.y + (P.getY(n) - q.y) * k * (o.fy ?? 1), q.z + (P.getZ(n) - q.z) * k * (o.fz ?? 1)); } } g.computeVertexNormals(); return g; }
  const lathe = (pts, seg = 28, a0 = 0, a1 = PI * 2) => { if (pts[0][1] > pts[pts.length - 1][1]) pts = pts.slice().reverse(); const c = new T.SplineCurve(pts.map(p => new T.Vector2(...p))); return new T.LatheGeometry(c.getPoints(pts.length * 5), seg, a0, a1); };

  /* ---------- 기운 ---------- */
  const auraG = (() => { const p = []; for (let i = 0; i <= 14; i++) { const v = i / 14; p.push(new T.Vector2(.95 * sin(min(1, v * 1.5 + .28) * PI / 1.02) ** .7 * (1 - v * .35) + .03, v * 3.1 - .05)); } return new T.LatheGeometry(p, 40); })();
  const auraV = 'varying vec2 u;varying float f;void main(){u=uv;vec3 n=normalize(normalMatrix*normal);vec4 m=modelViewMatrix*vec4(position,1.);f=abs(dot(n,normalize(-m.xyz)));gl_Position=projectionMatrix*m;}';
  const auraF = `varying vec2 u;varying float f;uniform float t,k;uniform vec3 c;
    float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*4578.5);}
    float n(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);float w=12.;return mix(mix(h(vec2(mod(i.x,w),i.y)),h(vec2(mod(i.x+1.,w),i.y)),q.x),mix(h(vec2(mod(i.x,w),i.y+1.)),h(vec2(mod(i.x+1.,w),i.y+1.)),q.x),q.y);}
    void main(){float a=n(vec2(u.x*12.,u.y*2.6-t*5.));a=smoothstep(.36,.75,a+(1.-u.y)*.28);float rim=1.-smoothstep(.0,.75,f);
    float al=a*(.22+rim)*(1.-smoothstep(.55,1.,u.y))*k*.75;gl_FragColor=vec4(mix(c,vec3(1.),a*.35*rim)*1.15,al);}`;

  /* ---------- 입자 ---------- */
  const NP = 900, pg = new T.BufferGeometry(), pp = new Float32Array(NP * 3), pc = new Float32Array(NP * 3), ps = new Float32Array(NP), PA = Array.from({ length: NP }, () => ({ l: 0 })); let pi = 0;
  pg.setAttribute('position', new T.BufferAttribute(pp, 3)); pg.setAttribute('color', new T.BufferAttribute(pc, 3)); pg.setAttribute('size', new T.BufferAttribute(ps, 1));
  const pts = new T.Points(pg, new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { h: { value: 800 } }, vertexShader: 'attribute float size;attribute vec3 color;varying vec3 c;uniform float h;void main(){c=color;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=size*h/max(.5,-m.z);gl_Position=projectionMatrix*m;}', fragmentShader: 'varying vec3 c;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.0,d);gl_FragColor=vec4(c*(.5+.4*a),a*a);}' }));
  pts.frustumCulled = false; scene.add(pts); const tc = new T.Color();
  function puff(p, v, col, size, life, o = {}) { const q = PA[pi]; tc.set(col); Object.assign(q, { x: p.x, y: p.y, z: p.z, vx: v.x, vy: v.y, vz: v.z, s: size, l: life, L: life, g: o.g || 0, to: o.to, d: o.d ?? .96 }); pc.set([tc.r, tc.g, tc.b], pi * 3); pi = (pi + 1) % NP; }
  const burst = (p, col, n = 40, sp = 6, size = .3, o = {}) => { for (let i = 0; i < n; i++) { const a = random() * 7, b = Math.acos(rnd(-1, 1)), s = sp * rnd(.3, 1); puff(p, V(cos(a) * sin(b) * s, cos(b) * s, sin(a) * sin(b) * s), col, size * rnd(.5, 1.2), rnd(.3, .8), o); } };
  const gather = (f, col, n = 3) => { const h = f.hands(); for (let i = 0; i < n; i++) { const a = random() * 7, d = rnd(1.4, 2.6); puff(h.clone().add(V(cos(a) * d, rnd(-1, 1.6), sin(a) * d)), V(), col, .2, .45, { to: h }); } };
  function stepP(dt) { for (let i = 0; i < NP; i++) { const q = PA[i]; if (q.l <= 0) { ps[i] = 0; continue; } q.l -= dt; if (q.to) { const k = min(1, dt * 7); q.x += (q.to.x - q.x) * k; q.y += (q.to.y - q.y) * k; q.z += (q.to.z - q.z) * k; } else { const d = q.d ** (dt * 60); q.vx *= d; q.vy = q.vy * d - q.g * dt; q.vz *= d; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; } pp[i * 3] = q.x; pp[i * 3 + 1] = q.y; pp[i * 3 + 2] = q.z; ps[i] = q.s * max(0, min(1, q.l / q.L * 1.6)); } pg.attributes.position.needsUpdate = pg.attributes.color.needsUpdate = pg.attributes.size.needsUpdate = true; }

  const fx = [];
  const addFx = (o, life, up) => { scene.add(o); fx.push({ o, l: life, L: life, up }); };
  function bolt(p, col) { const a = [p.clone()]; for (let i = 0; i < 4; i++) a.push(a[i].clone().add(V(rnd(-.25, .25), rnd(-.3, .3), rnd(-.25, .25)))); addFx(new T.Line(new T.BufferGeometry().setFromPoints(a), new T.LineBasicMaterial({ color: new T.Color(col).multiplyScalar(2.5), transparent: true })), .12, (o, k) => o.material.opacity = k); }
  const ringG = new T.RingGeometry(.82, 1, 56);
  function ring(p, col, size = 4, life = .5, rot = [-PI / 2, 0, 0]) { const m = new T.Mesh(ringG, new T.MeshBasicMaterial({ color: new T.Color(col).multiplyScalar(1.05), transparent: true, side: T.DoubleSide, depthWrite: false, blending: T.AdditiveBlending })); m.position.copy(p); m.rotation.set(...rot); addFx(m, life, (o, k) => { o.scale.setScalar(.2 + size * ease.out(1 - k)); o.material.opacity = k; }); }
  const dust = (p, n = 8) => { for (let i = 0; i < n; i++) { const m = new T.Mesh(G.lo, dustM.clone()); m.position.copy(p).add(V(rnd(-.4, .4), .1, rnd(-.4, .4))); const v = V(rnd(-1.6, 1.6), rnd(.4, 1.4), rnd(-1.6, 1.6)), s = rnd(.12, .32); addFx(m, rnd(.35, .7), (o, k, dt) => { o.position.addScaledVector(v, dt); o.scale.setScalar(s * (1.6 - k)); o.material.opacity = k * .8; }); } };
  const dustM = toon(0xfff0dc, { transparent: true, depthWrite: false });
  const rubble = (p, n = 5) => { for (let i = 0; i < n; i++) { const m = new T.Mesh(G.box, toon(0xd9c4a0)); const a = random() * 7, d = rnd(.7, 1.7), s = rnd(.05, .15); m.position.set(p.x + cos(a) * d, .05, p.z + sin(a) * d); const v = rnd(.8, 2.4); addFx(m, rnd(.6, 1.1), (o, k, dt) => { o.position.y += v * dt; o.rotation.x += dt * 5; o.rotation.y += dt * 4; o.scale.setScalar(s * min(1, k * 3)); }); } };
  const confetti = (n = 90) => { for (let i = 0; i < n; i++) { const m = new T.Mesh(confG, new T.MeshBasicMaterial({ color: pickA([0xff5a3c, 0xffc933, 0x2bc4a4, 0x4a8cff, 0xff8fb8]), side: T.DoubleSide })); m.position.set(rnd(-6, 6), rnd(5, 10), rnd(-5, 5)); const r = rnd(2, 9), v = rnd(1.2, 2.6); addFx(m, rnd(3, 5.5), (o, k, dt) => { o.position.y -= v * dt; o.position.x += sin(o.position.y * 2 + r) * dt; o.rotation.x += r * dt; o.rotation.y += r * .7 * dt; }); } };
  const confG = new T.PlaneGeometry(.14, .22);

  // 장풍
  const beamG = new T.CylinderGeometry(1, 1, 1, 32, 1, true).rotateZ(-PI / 2).translate(.5, 0, 0);
  class Beam {
    constructor(col, w = .42) {
      this.w = w; this.g = new T.Group(); const c = new T.Color(col);
      this.core = new T.Mesh(beamG, new T.MeshBasicMaterial({ color: new T.Color(1.45, 1.42, 1.3) }));
      this.glow = new T.Mesh(beamG, new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: U.t, c: { value: c }, L: { value: 1 } }, vertexShader: 'varying vec2 u;varying float f;varying float x;void main(){u=uv;x=position.x;vec4 m=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);f=abs(dot(n,normalize(-m.xyz)));gl_Position=projectionMatrix*m;}', fragmentShader: 'varying vec2 u;varying float f,x;uniform float t,L;uniform vec3 c;void main(){float s=sin(u.x*25.+x*L*3.-t*38.)*.5+.5;float g=clamp(f,.001,1.);float a=smoothstep(.0,.3,g)*(.82+.18*s);gl_FragColor=vec4(mix(c*(.95+s*.3),vec3(1.1),smoothstep(.8,1.,g)*.6),a);}' }));
      const bm = new T.MeshBasicMaterial({ color: new T.Color(1.45, 1.42, 1.3) }), hm = new T.MeshBasicMaterial({ color: c.clone(), transparent: true, opacity: .55, depthWrite: false });
      this.src = new T.Mesh(G.sph, bm); this.srcG = new T.Mesh(G.sph, hm); this.tip = new T.Mesh(G.sph, bm); this.tipG = new T.Mesh(G.sph, hm);
      this.rings = [0, 1, 2].map(() => new T.Mesh(G.tor, new T.MeshBasicMaterial({ color: c.clone().multiplyScalar(.9), transparent: true, blending: T.AdditiveBlending, depthWrite: false })));
      this.g.add(this.core, this.glow, this.src, this.srcG, this.tip, this.tipG, ...this.rings); scene.add(this.g); this.k = 1; this.len = .01; this.col = c; this.ball = false; beams.add(this);
    }
    aim(a, b) { this.g.position.copy(a); const d = b.clone().sub(a); this.len = max(.01, d.length()); this.g.quaternion.setFromUnitVectors(V(1, 0, 0), d.normalize()); return this; }
    update(t) {
      const w = this.w * this.k, j = 1 + sin(t * 55) * .09, L = this.len, on = !this.ball; [this.core, this.glow, this.tip, this.tipG, ...this.rings].forEach(m => m.visible = on);
      this.core.scale.set(L, w * .55 * j, w * .55 * j); this.glow.scale.set(L, w * 1.15, w * 1.15); this.glow.material.uniforms.L.value = L;
      this.src.scale.setScalar(w * .75 * j); this.srcG.scale.setScalar(w * 1.5 * (2 - j)); this.tip.position.x = this.tipG.position.x = L; this.tip.scale.setScalar(w * 1.05 * j); this.tipG.scale.setScalar(w * 1.9 * j);
      this.rings.forEach((r, i) => { const q = (t * 2.4 + i / 3) % 1; r.position.x = q * L; r.rotation.y = PI / 2; r.scale.setScalar(w * (1.2 + q * .8)); r.material.opacity = .75 * (1 - q); });
    }
    end() { beams.delete(this); scene.remove(this.g); }
  }
  const beams = new Set();


  // 타격 표시, 발차기 궤적
  const starT = canvasTex(256, 256, (x, w) => { x.translate(w / 2, w / 2); for (const [r, c] of [[1, '#ff7a1f'], [.78, '#ffd84a'], [.5, '#ffffff']]) { x.beginPath(); for (let i = 0; i < 22; i++) { const a = i / 22 * PI * 2, k = (i % 2 ? .48 : (i % 4 ? .82 : 1)) * r * w * .49; x.lineTo(cos(a) * k, sin(a) * k); } x.closePath(); x.fillStyle = c; x.fill(); } });
  function star(p, s = 1.6) { const m = new T.Sprite(new T.SpriteMaterial({ map: starT, transparent: true, depthTest: false, rotation: rnd(0, 6) })); m.renderOrder = 8; m.position.copy(p); addFx(m, .2, (o, k) => { o.scale.setScalar(s * (1.25 - k * .7)); o.material.opacity = min(1, k * 2.2); }); }
  function arc(p, col, s, size = 1.3, tilt = 0) { const g = new T.RingGeometry(.72, 1, 40, 1, -.2, 2.9), m = new T.Mesh(g, new T.MeshBasicMaterial({ color: new T.Color(col).multiplyScalar(1.3), transparent: true, side: T.DoubleSide, depthWrite: false })); m.position.copy(p); m.rotation.set(-PI / 2 + .35 + tilt, 0, s > 0 ? -1.6 : 1.3); m.scale.setScalar(size); addFx(m, .24, (o, k, dt) => { o.rotation.z += dt * 9 * s; o.material.opacity = k; }); }
  function strike(x, z, col) { for (let q = 0; q < 3; q++) { const a = [V(x + rnd(-1, 1), 11, z)]; for (let i = 1; i <= 11; i++) a.push(V(x + rnd(-.55, .55) * (1 - i / 11), 11 - i, z + rnd(-.3, .3))); const g = new T.TubeGeometry(new T.CatmullRomCurve3(a, false, 'catmullrom', 0), 44, q ? .035 : .09, 5); addFx(new T.Mesh(g, new T.MeshBasicMaterial({ color: new T.Color(q ? col : 0xffffff).multiplyScalar(1.5), transparent: true })), .26, (o, k) => o.material.opacity = k); } burst(V(x, .3, z), col, 26, 7, .35); ring(V(x, .08, z), col, 2.6, .4); }

  // 머리 위 분수 표
  function fracTag(col = '#1d1430') {
    const t = canvasTex(192, 224, () => { }), s = new T.Sprite(new T.SpriteMaterial({ map: t, depthTest: false, transparent: true, sizeAttenuation: false })); s.renderOrder = 9; s.scale.set(.083, .097, 1); s.visible = false; scene.add(s);
    s.set = (f, bg = '#fff6e0') => { s.visible = !!f; if (!f) return; t.redraw((x, w, h) => { x.fillStyle = bg; x.strokeStyle = col; x.lineWidth = 9; x.beginPath(); x.roundRect(8, 8, w - 16, h - 44, 34); x.fill(); x.stroke(); x.beginPath(); x.moveTo(w / 2 - 18, h - 39); x.lineTo(w / 2, h - 8); x.lineTo(w / 2 + 18, h - 39); x.fill(); x.stroke(); x.fillRect(w / 2 - 14, h - 46, 28, 10); x.fillStyle = col; x.textAlign = 'center'; x.textBaseline = 'middle'; if (typeof f === 'string') { x.font = '70px "Paperlogy",sans-serif'; x.fillText(f, w / 2, h / 2 - 12); return; } if (f.n === 0) { x.font = '110px "Paperlogy",sans-serif'; x.fillText('0', w / 2, h / 2 - 8); return; } x.font = '74px "Paperlogy",sans-serif'; x.fillText(f.n, w / 2, 58); x.fillText(f.d, w / 2, 142); x.fillRect(w / 2 - 50, 93, 100, 9); }); };
    return s;
  }

  /* ---------- 카메라 ---------- */
  const C = { p: V(0, 5, 14), l: V(0, 1, 0), tp: V(0, 5, 14), tl: V(0, 1, 0), rate: 4, yaw: 0, pit: 0, zoom: 1, shake: 0, off: 0, offTo: 0, orbit: 0 };
  const portrait = () => vw / vh < 1;
  function shot(p, l, rate = 4) { C.tp.copy(p); C.tl.copy(l); C.rate = rate; if (rate === 0) { C.p.copy(p); C.l.copy(l); } }
  const SHOT = {
    battle(s = 1, rate = 3.5) { if (portrait()) shot(V(-s * 7.7, 3.5, 2.3), V(s * 1.2, 1.4, -.15), rate); else { const d = max(7.6, 10.4 / (2 * Math.tan(cam.fov * PI / 360) * (vw / vh))); shot(V(s * -1.6, 2.7, d), V(s * .15, 1.55, 0), rate); } },
    side(x = 0, rate = 6, d = 0) { shot(V(x, 1.7, (portrait() ? 9.4 : 6.4) + d), V(x, 1.25, 0), rate); },
    beam(s, rate = 8) { if (portrait()) shot(V(-s * 5.2, 2, 4.3), V(s * 2, 1.35, 0), rate); else shot(V(-s * 2.6, 1.5, 7), V(s * .5, 1.35, 0), rate); },
    close(x, s, rate = 6, h = 1) { shot(V(x + s * 2.3 * h, 1.55 * h, 2.3 * h), V(x + s * .05, 1.45 * h, 0), rate); },
    low(x, s, rate = 7, h = 1) { shot(V(x + s * 2.2 * h, .5, 2.6 * h), V(x, 1.5 * h, 0), rate); },
    edge(s, rate = 4) { portrait() ? shot(V(s * 3.4, 3, 11), V(s * 8, 1, 0), rate) : shot(V(s * 2.8, 2.6, 8), V(s * 7.2, 1.1, 0), rate); },
    top(rate = 5) { shot(V(0, 9.5, 9), V(0, 1, 0), rate); },
    both(rate = 3) { shot(V(0, 2.8, portrait() ? 12.5 : 9), V(0, 1.35, 0), rate); },
    title(rate = 1.5) { portrait() ? shot(V(0, 1.5, 12), V(0, 2.1, 0), rate) : shot(V(0, 1.6, 8.4), V(0, 2.0, 0), rate); },
    stand(rate = 4) { portrait() ? shot(V(0, 1.6, 6.8), V(0, 1.12, 0), rate) : shot(V(0, 1.6, 6), V(1.55, 1.15, 0), rate); },
    arena(rate = 2) { shot(V(-6.5, 4.2, 11), V(0, 1.6, -1), rate); },
    face(rate = 5) { portrait() ? shot(V(0, 2.0, 3.7), V(0, 1.72, 0), rate) : shot(V(0, 1.95, 3.4), V(.8, 1.7, 0), rate); }
  };
  let drag = null, pin = 0, free = false; const touches = new Map();
  cv.addEventListener('pointerdown', e => { touches.set(e.pointerId, e); drag = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); pin = 0; });
  cv.addEventListener('pointermove', e => { if (!touches.has(e.pointerId)) return; touches.set(e.pointerId, e); if (!free) return; if (touches.size > 1) { const [a, b] = [...touches.values()], d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); if (pin) C.zoom = T.MathUtils.clamp(C.zoom * pin / d, .55, 1.7); pin = d; return; } C.yaw -= (e.clientX - drag[0]) * .008; C.pit = T.MathUtils.clamp(C.pit + (e.clientY - drag[1]) * .006, -.35, 1.05); drag = [e.clientX, e.clientY]; });
  for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, e => { touches.delete(e.pointerId); pin = 0; });
  cv.addEventListener('wheel', e => { if (free) { C.zoom = T.MathUtils.clamp(C.zoom * (1 + e.deltaY * .001), .55, 1.7); e.preventDefault(); } }, { passive: false });

  /* ---------- 시간 ---------- */
  let time = 0, ts = 1, tsTo = 1, paused = false; const jobs = new Set(), fighters = new Set();
  const tween = (d, f, e = ease.lin, real = false) => new Promise(r => jobs.add({ d, t: 0, f, e, r, real }));
  const wait = (d, real) => tween(d, () => { }, ease.lin, real);
  const slow = async (k, d) => { ts = k; await wait(d, true); ts = 1; };
  function step(rdt) {
    if (paused) return; const dt = rdt * ts; time += dt; U.t.value = time;
    for (const j of [...jobs]) { j.t += j.real ? rdt : dt; const k = min(1, j.t / j.d); j.f(j.e(k), dt); if (k >= 1) { jobs.delete(j); j.r(); } }
    fighters.forEach(f => f.update(dt, time)); stepP(dt); beams.forEach(b => b.update(time));
    for (let i = fx.length; i--;) { const f = fx[i]; f.l -= dt; if (f.l <= 0) { scene.remove(f.o); f.o.material.dispose?.(); if (f.o.isLine) f.o.geometry.dispose(); fx.splice(i, 1); } else f.up(f.o, f.l / f.L, dt); }
    ticks.forEach(f => f(dt, time));
    U.cheer.value += (cheerTo - U.cheer.value) * min(1, rdt * 4);
    const k = C.rate ? 1 - Math.exp(-C.rate * rdt) : 1; C.p.lerp(C.tp, k); C.l.lerp(C.tl, k); if (!free) { C.yaw *= 1 - k; C.pit *= 1 - k; C.zoom += (1 - C.zoom) * k; }
    C.off += (C.offTo - C.off) * min(1, rdt * 5); C.shake *= Math.exp(-5 * rdt);
    const o = C.p.clone().sub(C.l), sp = new T.Spherical().setFromVector3(o); sp.theta += C.yaw + C.orbit * sin(time * .3); sp.phi = T.MathUtils.clamp(sp.phi - C.pit, .12, 1.62); sp.radius *= C.zoom; o.setFromSpherical(sp);
    cam.position.copy(C.l).add(o); if (cam.position.y < .35) cam.position.y = .35; if (C.shake > .001) cam.position.add(V(rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)).multiplyScalar(C.shake)); cam.lookAt(C.l);
    cam.setViewOffset(vw, vh, 0, C.off * vh, vw, vh);
  }
  let cheerTo = .12; const ticks = new Set();
  const draw = () => quality > 0 ? comp.render() : ren.render(scene, cam);
  function setQuality(q) {
    quality = q; const pr = min(devicePixelRatio || 1, [1, 1.5, 2][q]); ren.setPixelRatio(pr); ren.setSize(vw, vh, false); pts.material.uniforms.h.value = vh * pr * 1.3;
    comp?.dispose(); if (q > 0) { const rt = new T.WebGLRenderTarget(vw * pr, vh * pr, { type: T.HalfFloatType, samples: q > 1 ? 4 : 2 }); comp = new T.EffectComposer(ren, rt); comp.setPixelRatio(1); comp.setSize(Math.round(vw * pr), Math.round(vh * pr)); comp.addPass(new T.RenderPass(scene, cam)); bloom = new T.UnrealBloomPass(new T.Vector2(vw / 2, vh / 2), .36, .5, 1.0); comp.addPass(bloom); comp.addPass(new T.OutputPass()); }
  }
  function resize() { const b = cv.parentElement.getBoundingClientRect(); if (!b.width || !b.height) return; vw = b.width; vh = b.height; cam.aspect = vw / vh; cam.fov = portrait() ? 50 : 40; cam.updateProjectionMatrix(); setQuality(quality); W.onresize?.(); }
  addEventListener('resize', resize);
  let ff = 1, last = 0, slowN = 0, frames = 0, auto = true;
  function loop(now) { requestAnimationFrame(loop); if (document.hidden) { last = now; return; } const d = (now - last) / 1000; last = now; const dt = min(.05, max(0, d)); if (ff > 1 && !paused) for (let i = 1; i < ff; i++) step(dt); step(dt); draw(); if (auto && !paused && d < .5) { frames++; if (d > .036) slowN++; if (frames >= 100) { if (slowN > 60 && quality > 0) setQuality(quality - 1); frames = slowN = 0; } } }


  // 작은 그림(메뉴 단추, 얼굴, 상점): 화면 밖에서 한 장씩 그린다
  const tS = new T.Scene(), tC = new T.PerspectiveCamera(28, 1, .1, 30); { tS.add(new T.HemisphereLight(0xffffff, 0xb09ac0, 1.7)); const l = new T.DirectionalLight(0xffffff, 1.9); l.position.set(-2, 4, 5); tS.add(l); }
  const TN = window.__TN || 232, tRT = new T.WebGLRenderTarget(TN, TN, { samples: 4 }), tB = new Uint8Array(TN * TN * 4), tL = Uint8ClampedArray.from({ length: 256 }, (_, i) => { const v = i / 255; return 255 * (v <= .0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - .055); }), tCv = document.createElement('canvas'); tCv.width = tCv.height = TN;
  function snap(obj, cp, cl) { tS.add(obj); tC.position.set(...cp); tC.lookAt(...cl); const a = ren.getClearAlpha(), sh = ren.shadowMap.enabled; ren.shadowMap.autoUpdate = false; ren.setClearAlpha(0); ren.setRenderTarget(tRT);
    // 귀나 뿔이 위쪽, 옆쪽 가장자리에 닿으면 아래는 그대로 두고 조금씩 물러나 다시 찍는다
    for (let q = 0; ; q++) { ren.setRenderTarget(null); ren.setRenderTarget(tRT); ren.clear(); ren.render(tS, tC); ren.readRenderTargetPixels(tRT, 0, 0, TN, TN, tB); let cut = 0; for (let i = 0; i < TN; i++) { for (let e = 0; e < 3; e++) if (tB[((TN - 1 - e) * TN + i) * 4 + 3] > 40) cut++; if (i > TN * .5) for (let e = 0; e < 2; e++) { if (tB[(i * TN + e) * 4 + 3] > 40) cut++; if (tB[(i * TN + TN - 1 - e) * 4 + 3] > 40) cut++; } } if (cut < 3 || q > 9) break; const l = V(...cl), d = tC.position.clone().sub(l.setY(tC.userData.y ?? cl[1])), g = d.length() * .08 * Math.tan(tC.fov * Math.PI / 360); tC.userData.y = l.y + g; tC.position.copy(l).add(d.multiplyScalar(1.08)); tC.position.y += g; tC.lookAt(l.x, l.y + g, l.z); }
    tC.userData.y = undefined; ren.setRenderTarget(null); ren.setClearAlpha(a); ren.shadowMap.autoUpdate = true; tS.remove(obj); const x = tCv.getContext('2d'), im = x.createImageData(TN, TN); for (let y = 0; y < TN; y++) for (let i = 0; i < TN; i++) { const p = ((TN - 1 - y) * TN + i) * 4, q = (y * TN + i) * 4, al = tB[p + 3] / 255 || 1; for (let c = 0; c < 3; c++) im.data[q + c] = tL[min(255, tB[p + c] / al) | 0]; im.data[q + 3] = tB[p + 3]; } x.putImageData(im, 0, 0); return tCv.toDataURL('image/png'); }
  const free3 = o => o.traverse(m => { if (m.userData.own) m.geometry.dispose(); });

  return { T, V, G, U, scene, ren, hemi, sun, toon, rim, outline, OL, Build, lock, lathe, cap, canvasTex, pickA, auraG, auraV, auraF, C, SHOT, shot, Beam, tween, wait, slow, ease, burst, gather, ring, dust, rubble, bolt, confetti, puff, star, arc, cam, fracTag, strike, addFx, snap, free3, ticks, fighters,
    resize, step, draw, ff: v => { ff = v; }, cut() { C.p.copy(C.tp); C.l.copy(C.tl); }, setQuality, rnd, portrait, start: () => { resize(); last = performance.now(); requestAnimationFrame(loop); }, cheer: v => cheerTo = v, free: v => { free = v; }, clear() { ff = 1; [...beams].forEach(b => b.end()); jobs.clear(); ts = 1; }, pause: v => paused = v, onresize: null, get quality() { return quality; }, auto: v => auto = v, size: () => [vw, vh] };
})();
