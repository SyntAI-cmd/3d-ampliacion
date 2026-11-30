/* ============================================================
   MODELO 3D (three.js r147), generado desde los mismos elementos
   del plano. Mundo: X = x, Z = y, Y = altura (metros).
   Calidad del anteproyecto: panel sándwich, epoxi, acero
   inoxidable, cielo con iluminación ambiente y sombras suaves.
   ============================================================ */
const Vista3D = (() => {
  const host = $('#gl'), aviso3 = $('#aviso3d'), capaEtq = $('#etq3d');
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let T3, R3, escena, cam, ctl, listo = false, activo = false, raf = 0, sucio = 2, ult = 0, pend = false;
  let corte = false, verOfi = true, verFlujo = true, verLbl = true, animar = !quieto, vuelo = null, kCorte = 0, vistaAct = 'iso';
  let G = {}, mat = {}, centro = { x: 0, y: 0, r: 60 }, etqs = [], cajaSel = null, selIds = new Set(), modesto = false;
  const grupos = new Map(), cintas = [];
  let azar = 7; const rnd = () => (azar = (azar * 16807) % 2147483647) / 2147483647;
  const REAL = {
    '--z-frio': '#2f74a8', '--z-bal': '#e8912d', '--z-carga': '#2e8b4f', '--z-ofi': '#5b6fb5', '--z-lav': '#128a94', '--z-acc': '#8a6d3b', '--z-play': '#85807c', '--z-calle': '#4d4a48',
    '--f1': '#1683e0', '--f2': '#f0a000', '--f3': '#12a85c', '--f4': '#0aa5b5', '--ci': '#c0262b', '--ce': '#7a3fbf', '--rojo': BRAND.rojo, '--guia': '#f2b705',
    '--mob': '#dcdad6', '--muro': '#2a2826', '--fino': '#96918c', '--tinta': '#1a1a1a', '--tinta2': '#5e5b58', '--vidrio': '#8cc3dc', '--arbol': '#7d9a5a', '--via': '#f2f0ea'
  };
  const colorDe = c => !c ? '#999999' : c.startsWith('--') ? (REAL[c] || '#999999') : c;

  /* ---------- texturas ---------- */
  function lienzo(w, h, f, rep) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h);
    const t = new T3.CanvasTexture(c); t.encoding = T3.sRGBEncoding; t.anisotropy = modesto ? 2 : 8;
    t.wrapS = t.wrapT = T3.RepeatWrapping; if (rep) t.repeat.set(rep, rep);
    return t;
  }
  function grano(base, vari, n, rep, lineas) {
    return lienzo(512, 512, (g, w, h) => {
      g.fillStyle = base; g.fillRect(0, 0, w, h);
      for (let i = 0; i < n; i++) { const k = rnd(); g.fillStyle = vari[(rnd() * vari.length) | 0]; g.globalAlpha = .12 + k * .3; const r = 1 + rnd() * 3.2; g.fillRect(rnd() * w, rnd() * h, r, r); }
      for (let i = 0; i < 18; i++) { g.globalAlpha = .012; g.fillStyle = i % 2 ? '#000' : '#fff'; g.beginPath(); g.arc(rnd() * w, rnd() * h, 30 + rnd() * 90, 0, 7); g.fill(); }
      g.globalAlpha = 1; if (lineas) lineas(g, w, h);
    }, rep);
  }
  function materiales() {
    const acanal = (c1, c2) => lienzo(256, 256, (g) => {
      const gr = g.createLinearGradient(0, 0, 256, 0);
      for (let i = 0; i < 4; i++) { const a = i / 4; gr.addColorStop(a, c1); gr.addColorStop(a + .17, c1); gr.addColorStop(a + .2, c2); gr.addColorStop(a + .235, c1); }
      g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
    }, 1);
    const S = (o) => new T3.MeshStandardMaterial(Object.assign({ roughness: .8, metalness: 0, envMapIntensity: .72 }, o));
    const pan = acanal('#f7f6f3', '#d3d0cb'), pano = acanal('#343332', '#1f1e1e'), cub = acanal('#dfe4e6', '#aeb7bb');
    const bump = acanal('#ffffff', '#555555'); bump.encoding = T3.LinearEncoding;
    mat = {
      panel: S({ map: pan, bumpMap: bump, bumpScale: .02, roughness: .5, metalness: .12 }),
      oscuro: S({ map: pano, bumpMap: bump, bumpScale: .02, roughness: .5, metalness: .2 }),
      cubierta: S({ map: cub, bumpMap: bump, bumpScale: .03, roughness: .42, metalness: .35, side: T3.DoubleSide }),
      pir: S({ color: '#f4f8fa', roughness: .4 }),
      blanco: S({ color: '#f5f7f8', roughness: .45 }),
      gris: S({ color: '#9aa4aa', roughness: .6 }),
      acero: S({ color: '#c4cccf', roughness: .32, metalness: .75 }),
      estr: S({ color: '#2b2a2a', roughness: .55, metalness: .4 }),
      negro: S({ color: '#1a1e20', roughness: .9 }),
      goma: S({ color: '#15181a', roughness: .95 }),
      rojo: S({ color: BRAND.rojo, roughness: .42, envMapIntensity: .5 }),
      rojoOsc: S({ color: BRAND.rojoOsc, roughness: .42, envMapIntensity: .5 }),
      nombre: S({ color: BRAND.negro, roughness: .45, envMapIntensity: .5 }),
      amar: S({ color: '#f2b705', roughness: .5 }),
      azul: S({ color: '#2463a8', roughness: .6 }),
      madera: S({ color: '#b98d5c', roughness: .9 }),
      zocalo: S({ map: grano('#aeb3b3', ['#8f9595', '#c8cccb'], 1500, .25), roughness: .95 }),
      horm: S({ map: grano('#a9adab', ['#929795', '#bcc0be'], 2600, .25, (g, w, h) => { g.strokeStyle = 'rgba(90,96,96,.55)'; g.lineWidth = 2; g.strokeRect(0, 0, w, h); }), roughness: .9 }),
      asfalto: S({ map: grano('#4c5155', ['#3d4246', '#5f6569', '#34393c'], 5200, .22), roughness: .96 }),
      pasto: S({ map: grano('#6f8550', ['#5c7342', '#83985f', '#979a6c', '#50683a'], 8500, .19), roughness: 1 }),
      cesped: S({ map: grano('#5f7a43', ['#4f6a37', '#6f8b4e', '#7a9455'], 6000, .3), roughness: 1 }),
      epoxi: grano('#d4d5ce', ['#c9cac2', '#dddfd8'], 900, .2),
      linea: S({ color: '#f5f6f4', roughness: .8 }),
      lineaA: S({ color: '#f2b705', roughness: .8 }),
      vidrio: S({ color: '#8fb6c8', roughness: .06, metalness: .35, transparent: true, opacity: .42, envMapIntensity: 1.6 }),
      vidrioC: S({ color: '#cfe4ee', roughness: .05, metalness: .1, transparent: true, opacity: .16, depthWrite: false, envMapIntensity: 1.1 }),
      vidrioO: S({ color: '#16222a', roughness: .08, metalness: .5, envMapIntensity: 1.4 }),
      luz: new T3.MeshBasicMaterial({ color: '#fff7df' }),
      tronco: S({ color: '#8b8071', roughness: 1 }),
      hoja: S({ color: '#ffffff', roughness: .95, flatShading: true }),
      lona: S({ color: '#2a2f32', roughness: .95 }),
      piel: S({ color: '#b98a68', roughness: .9 }), pant: S({ color: '#2a3138', roughness: .9 }),
      alfombra: S({ color: '#8b949a', roughness: 1 }), madOf: S({ color: '#d8c3a0', roughness: .7 }),
      agua: S({ color: '#5aa8c8', roughness: .1, metalness: .1, transparent: true, opacity: .7 })
    };
    mat.peligro = S({ map: lienzo(128, 128, g => { g.fillStyle = '#f2b705'; g.fillRect(0, 0, 128, 128); g.strokeStyle = '#191c1e'; g.lineWidth = 22; for (let i = -128; i < 256; i += 64) { g.beginPath(); g.moveTo(i, 140); g.lineTo(i + 152, -12); g.stroke(); } }, 2), roughness: .7 });
  }
  const tintes = new Map();
  function epoxi(color, t = .16) {
    const k = color + t; if (tintes.has(k)) return tintes.get(k);
    const m = new T3.MeshStandardMaterial({ map: mat.epoxi, color: new T3.Color('#ffffff').lerp(new T3.Color(color), t), roughness: .4, envMapIntensity: .7 });
    tintes.set(k, m); return m;
  }
  const colores = new Map();
  function S1(color, o) { const k = color + JSON.stringify(o || {}); if (!colores.has(k)) colores.set(k, new T3.MeshStandardMaterial(Object.assign({ color: new T3.Color(color), roughness: .6, envMapIntensity: .7 }, o || {}))); return colores.get(k); }

  /* ---------- geometría auxiliar (coordenadas locales del grupo) ---------- */
  function caja(g, cx, cy, w, h, z0, alto, m, sombra = 3) {
    w = Math.max(w, .01); h = Math.max(h, .01); alto = Math.max(alto, .01);
    const geo = new T3.BoxGeometry(w, alto, h), uv = geo.attributes.uv;
    const dims = [[h, alto], [h, alto], [w, h], [w, h], [w, alto], [w, alto]];
    for (let f = 0; f < 6; f++) for (let v = 0; v < 4; v++) { const i = f * 4 + v; uv.setXY(i, uv.getX(i) * dims[f][0], uv.getY(i) * dims[f][1]); }
    const o = new T3.Mesh(geo, m); o.position.set(cx, z0 + alto / 2, cy);
    o.castShadow = !!(sombra & 1); o.receiveShadow = !!(sombra & 2); g.add(o); return o;
  }
  function cil(g, x, y, z0, z1, r, m, r2, seg = 16) {
    const o = new T3.Mesh(new T3.CylinderGeometry(r2 == null ? r : r2, r, z1 - z0, seg), m);
    o.position.set(x, (z0 + z1) / 2, y); o.castShadow = o.receiveShadow = true; g.add(o); return o;
  }
  function cilH(g, x0, x1, y, z, r, m, seg = 20) { /* cilindro horizontal a lo largo de x */
    const o = new T3.Mesh(new T3.CylinderGeometry(r, r, x1 - x0, seg), m); o.rotation.z = Math.PI / 2; o.position.set((x0 + x1) / 2, z, y); o.castShadow = o.receiveShadow = true; g.add(o); return o;
  }
  function barra(g, a, b, r, m) { /* a, b = [x, y, z] locales */
    const A = new T3.Vector3(a[0], a[2], a[1]), B = new T3.Vector3(b[0], b[2], b[1]), d = B.clone().sub(A);
    const o = new T3.Mesh(new T3.CylinderGeometry(r, r, d.length(), 8), m);
    o.position.copy(A).addScaledVector(d, .5); o.quaternion.setFromUnitVectors(new T3.Vector3(0, 1, 0), d.normalize()); o.castShadow = true; g.add(o); return o;
  }
  function plano(g, pts, z, m) {
    const s = new T3.Shape(pts.map(p => new T3.Vector2(p[0], p[1])));
    const geo = new T3.ShapeGeometry(s); geo.rotateX(Math.PI / 2);
    const o = new T3.Mesh(geo, m.side === T3.DoubleSide ? m : Object.assign(m.clone(), { side: T3.DoubleSide })); o.position.y = z; o.receiveShadow = true; g.add(o); return o;
  }
  function cartelTxt(g, x, y, z, w, h, txt, color, fondo, rotY) {
    const t = lienzo(Math.round(w * 160), Math.round(h * 160), (c, W, H) => { c.fillStyle = fondo; c.fillRect(0, 0, W, H); c.fillStyle = color; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `700 ${Math.round(H * .62)}px "Source Sans 3",Arial,sans-serif`; c.fillText(txt, W / 2, H * .53, W * .94); });
    const o = new T3.Mesh(new T3.PlaneGeometry(w, h), new T3.MeshStandardMaterial({ map: t, roughness: .6 })); o.position.set(x, z, y); o.rotation.y = rotY || 0; g.add(o); return o;
  }

  /* cajones plásticos instanciados */
  let lotes = {};
  function cajon(g, x, y, z, color, e = [.6, .3, .4], rot = 0) {
    const v = new T3.Vector3(x, z + e[1] / 2, y); g.updateMatrixWorld(true); v.applyMatrix4(g.matrixWorld);
    (lotes[color] = lotes[color] || []).push([v, g.rotation.y + rot, e]);
  }
  function volcarCajones() {
    const geo = new T3.BoxGeometry(1, 1, 1), M4 = new T3.Matrix4(), q = new T3.Quaternion(), up = new T3.Vector3(0, 1, 0);
    for (const k in lotes) {
      const im = new T3.InstancedMesh(geo, new T3.MeshStandardMaterial({ color: '#fff', roughness: .75 }), lotes[k].length);
      const base = new T3.Color(k), c = new T3.Color();
      lotes[k].forEach(([v, r, e], i) => { q.setFromAxisAngle(up, r); M4.compose(v, q, new T3.Vector3(e[0], e[1], e[2])); im.setMatrixAt(i, M4); im.setColorAt(i, c.copy(base).multiplyScalar(.88 + rnd() * .16)); });
      im.castShadow = im.receiveShadow = true; G.base.add(im);
    }
    lotes = {};
  }
  function palletCarga(g, x, y, z, niveles, color) {
    cajon(g, x, y, z, '#c9965b', [1.0, .13, 1.2]);
    for (let n = 0; n < niveles; n++) for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) cajon(g, x - .24 + i * .48, y - .29 + j * .58, z + .14 + n * .31, color, [.455, .29, .56]);
  }
  function persona(g, x, y, z, rot = 0, gorra) {
    const p = new T3.Group();
    const add = (geo, m, px, py, pz) => { const o = new T3.Mesh(geo, m); o.position.set(px, py, pz); o.castShadow = true; p.add(o); };
    add(new T3.CylinderGeometry(.085, .075, .82, 8), mat.pant, 0, .41, -.1); add(new T3.CylinderGeometry(.085, .075, .82, 8), mat.pant, 0, .41, .1);
    add(new T3.CylinderGeometry(.2, .16, .62, 10), mat.blanco, 0, 1.12, 0); add(new T3.CylinderGeometry(.165, .165, .07, 10), gorra || mat.rojo, 0, .84, 0);
    add(new T3.CylinderGeometry(.055, .05, .6, 7), mat.blanco, .04, 1.1, -.25); add(new T3.CylinderGeometry(.055, .05, .6, 7), mat.blanco, .04, 1.1, .25);
    add(new T3.SphereGeometry(.13, 12, 10), mat.piel, 0, 1.58, 0); add(new T3.SphereGeometry(.14, 12, 6, 0, 7, 0, 1.5), gorra || mat.rojo, 0, 1.6, 0);
    p.position.set(x, z, y); p.rotation.y = rot; g.add(p); return p;
  }

  /* ---------- camión refrigerado con la marca ---------- */
  let matLado = null, matLadoI = null, matGallo = null;
  const imagen = (uri, f) => { const im = new Image(); im.onload = () => { f(im); sucio = 2; }; im.src = uri; };
  function texturaLado() {
    const hacer = (espejo) => {
      const t = lienzo(1140, 456, () => { });
      const dib = (img) => {
        const g = t.image.getContext('2d'); g.clearRect(0, 0, 1140, 456); g.save(); if (espejo) { g.translate(1140, 0); g.scale(-1, 1); }
        g.fillStyle = '#e9dcc3'; g.beginPath(); g.moveTo(0, 360); g.bezierCurveTo(260, 300, 420, 470, 700, 388); g.bezierCurveTo(880, 338, 1010, 270, 1140, 236); g.lineTo(1140, 456); g.lineTo(0, 456); g.fill();
        g.fillStyle = BRAND.rojo; g.beginPath(); g.moveTo(0, 392); g.bezierCurveTo(260, 330, 430, 490, 720, 412); g.bezierCurveTo(900, 362, 1020, 310, 1140, 268); g.lineTo(1140, 456); g.lineTo(0, 456); g.fill(); g.restore();
        if (img) { const w = 720, h = w * img.height / img.width; g.drawImage(img, espejo ? 340 : 80, 44, w, h); }
        t.needsUpdate = true;
      };
      dib(null); imagen(logoURI('h', BRAND.rojo, BRAND.negro, BRAND.rojoOsc, 964), dib);
      return new T3.MeshStandardMaterial({ map: t, transparent: true, roughness: .5, envMapIntensity: .6, polygonOffset: true, polygonOffsetFactor: -1 });
    };
    matLado = hacer(false); matLadoI = hacer(true);
    const ti = lienzo(256, 264, () => { }); imagen(logoURI('i', BRAND.rojo, 0, 0, 256), im => { ti.image.getContext('2d').drawImage(im, 0, 0, 256, 264); ti.needsUpdate = true; });
    matGallo = new T3.MeshStandardMaterial({ map: ti, transparent: true, roughness: .5, polygonOffset: true, polygonOffsetFactor: -2 });
  }
  function camion3d(largoCaja = 5.9) {
    if (!matLado) texturaLado();
    const g = new T3.Group(), L = largoCaja, X = L - 5.9;
    const B = (x0, y0, z0, x1, y1, z1, m) => { const o = new T3.Mesh(new T3.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), m); o.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
    B(0, 1.06, -1.22, L, 3.5, 1.22, mat.blanco);
    B(-.01, 1.06, -1.23, .07, 3.51, -1.14, mat.acero); B(-.01, 1.06, 1.14, .07, 3.51, 1.23, mat.acero); B(-.01, 3.42, -1.23, .07, 3.51, 1.23, mat.acero); B(L - .06, 1.06, -1.23, L + .01, 3.51, 1.23, mat.acero);
    B(.1, 1.08, -1.226, L - .08, 1.16, 1.226, mat.rojo); B(-.02, 1.15, -.02, 0, 3.4, .02, mat.gris);
    B(0, .78, -.45, 7.9 + X, 1.02, .45, mat.estr); B(-.02, .55, -1.1, .08, .72, 1.1, mat.estr);
    B(L, 2.78, -.85, L + .65, 3.46, .85, mat.blanco); B(L + .65, 2.86, -.75, L + .68, 3.2, .75, mat.estr);
    const s = new T3.Shape([[6.1, .62], [8.2, .62], [8.24, 1.5], [8.02, 2.5], [7.8, 2.68], [6.1, 2.68]].map(p => new T3.Vector2(p[0] + X, p[1])));
    const cab = new T3.Mesh(new T3.ExtrudeGeometry(s, { depth: 2.16, bevelEnabled: true, bevelSize: .06, bevelThickness: .06, bevelSegments: 2 }), mat.blanco);
    cab.position.z = -1.08; cab.castShadow = true; g.add(cab);
    const pb = new T3.Mesh(new T3.PlaneGeometry(1.98, 1.0), mat.vidrioO); pb.position.set(8.205 + X, 2.0, 0); pb.rotation.y = Math.PI / 2; pb.rotation.order = 'YXZ'; pb.rotation.x = -.215; g.add(pb);
    [-1, 1].forEach(l => {
      const v = new T3.Mesh(new T3.ShapeGeometry(new T3.Shape([[6.55, 1.62], [7.95, 1.62], [7.82, 2.42], [6.55, 2.42]].map(p => new T3.Vector2(p[0] + X, p[1])))), Object.assign(mat.vidrioO.clone(), { side: T3.DoubleSide })); v.position.z = l * 1.146; g.add(v);
      B(7.95 + X, 1.6, l * 1.36 - .1, 8.05 + X, 2.15, l * 1.36 + .1, mat.negro);
      const lado = new T3.Mesh(new T3.PlaneGeometry(L - .2, 2.28), l < 0 ? matLadoI : matLado); lado.position.set(L / 2, 2.23, l * 1.232); if (l < 0) lado.rotation.y = Math.PI; g.add(lado);
      const ic = new T3.Mesh(new T3.PlaneGeometry(.52, .54), matGallo); ic.position.set(7.2 + X, 1.24, l * 1.15); if (l < 0) ic.rotation.y = Math.PI; g.add(ic);
      B(8.2 + X, .86, l * .85 - .2, 8.3 + X, 1.06, l * .85 + .2, mat.luz);
      const ruedas = [1.35, 7.15 + X].concat(L > 8 ? [2.65] : []);
      ruedas.forEach(x => { const r = new T3.Mesh(new T3.CylinderGeometry(.48, .48, .3, 20), mat.goma); r.rotation.x = Math.PI / 2; r.position.set(x, .48, l * 1.03); r.castShadow = true; g.add(r); const ll = new T3.Mesh(new T3.CylinderGeometry(.25, .25, .02, 16), mat.acero); ll.rotation.x = Math.PI / 2; ll.position.set(x, .48, l * 1.175); g.add(ll); });
    });
    B(8.16 + X, .5, -1.1, 8.3 + X, .82, 1.1, mat.negro);
    return g;
  }
  /* cartel con el logo oficial en relieve (geometría del SVG, sin redibujar) */
  let logoGeo = null;
  function logo3d(ancho, prof) {
    if (!logoGeo) {
      logoGeo = [];
      const datos = new T3.SVGLoader().parse(logoSVG('h', BRAND.rojo, BRAND.negro, BRAND.rojoOsc));
      datos.paths.forEach(p => {
        const hex = String(p.userData.style.fill).toLowerCase(), m = hex === BRAND.negro ? 'blanco' : hex === BRAND.rojoOsc ? 'rojoOsc' : 'rojo';
        T3.SVGLoader.createShapes(p).forEach(s => { const fy = c => c.getPoints(6).map(q => new T3.Vector2(q.x, -q.y)); const sh = new T3.Shape(fy(s)); sh.holes = s.holes.map(h => new T3.Path(fy(h))); logoGeo.push([new T3.ExtrudeGeometry(sh, { depth: 1, bevelEnabled: false }), m]); });
      });
    }
    const L = LOGO.h, k = ancho / L.b[2], g = new T3.Group(), inner = new T3.Group();
    logoGeo.forEach(([geo, m]) => { const o = new T3.Mesh(geo, mat[m]); o.castShadow = true; inner.add(o); });
    inner.position.set(-L.b[0] - L.b[2] / 2, L.b[1] + L.b[3] / 2, 0);
    g.add(inner); g.scale.set(k, k, prof); return g;
  }

  /* ---------- árboles instanciados ---------- */
  const arboles = [], aves = [];
  function avesVolcar() {
    if (!aves.length) return;
    const im = new T3.InstancedMesh(new T3.SphereGeometry(1, 10, 8), S1('#f3e9dc', { roughness: .7 }), aves.length), M4 = new T3.Matrix4(), q = new T3.Quaternion();
    aves.forEach((v, i) => { M4.compose(v, q, new T3.Vector3(.16, .26, .14)); im.setMatrixAt(i, M4); });
    im.castShadow = true; G.base.add(im); aves.length = 0;
  }
  function arbolesVolcar() {
    if (!arboles.length) return;
    const tr = new T3.InstancedMesh(new T3.CylinderGeometry(.07, .13, 1, 6), mat.tronco, arboles.length);
    const geo = new T3.IcosahedronGeometry(1, 0), pa = geo.attributes.position, vis = {};
    for (let i = 0; i < pa.count; i++) { const k = [pa.getX(i), pa.getY(i), pa.getZ(i)].map(v => v.toFixed(3)).join(); const f = vis[k] || (vis[k] = .78 + rnd() * .42); pa.setXYZ(i, pa.getX(i) * f, pa.getY(i) * f, pa.getZ(i) * f); }
    geo.computeVertexNormals();
    const N = modesto ? 30 : 56, ho = new T3.InstancedMesh(geo, mat.hoja, arboles.length * N), M4 = new T3.Matrix4(), q = new T3.Quaternion(), e = new T3.Euler(), c = new T3.Color();
    const verdes = ['#587f3a', '#678f42', '#4a7232', '#7a9c50', '#537b3e']; let n = 0;
    arboles.forEach(([x, y, h, ancho, alamo], i) => {
      M4.makeScale(1, h * .8, 1).setPosition(x, h * .4, y); tr.setMatrixAt(i, M4);
      for (let k = 0; k < N; k++) {
        const t = .2 + .8 * (k + .5) / N;
        const r = alamo ? 1.0 * Math.pow(Math.sin(Math.PI * Math.min(1, (t - .1) * .92 + .12)), .75) + .12 : ancho * Math.sin(Math.PI * Math.min(1, (t - .15) * 1.1)) + .2;
        const a = rnd() * 6.28, d = r * .92 * Math.sqrt(rnd()); e.set(rnd() * 6, rnd() * 6, rnd() * 6); q.setFromEuler(e); const s = .2 + r * (.12 + rnd() * .16);
        const zz = alamo ? t * h : h * .45 + t * h * .55;
        M4.compose(new T3.Vector3(x + Math.cos(a) * d, zz, y + Math.sin(a) * d), q, new T3.Vector3(s, s * 1.3, s)); ho.setMatrixAt(n, M4);
        ho.setColorAt(n++, c.set(verdes[(rnd() * 5) | 0]).multiplyScalar(.8 + t * .35));
      }
    });
    ho.count = n; ho.castShadow = tr.castShadow = true; ho.receiveShadow = true; G.base.add(tr, ho);
  }

  /* ---------- relaciones derivadas de los datos ---------- */
  const cajaDe = q => { const r2 = rad(q.rot), c2 = Math.abs(Math.cos(r2)), s2 = Math.abs(Math.sin(r2)), ww = (q.w * c2 + q.h * s2) / 2, hh = (q.w * s2 + q.h * c2) / 2; return [q.x - ww, q.y - hh, q.x + ww, q.y + hh]; };
  const dentroDe = (p, b) => p[0] > b[0] && p[0] < b[2] && p[1] > b[1] && p[1] < b[3];
  /* portón con un camión de culata delante: muelle de carga */
  function camionDe(p, objs) {
    const r = rad(p.rot), ux = Math.cos(r), uy = Math.sin(r), nx = -uy, ny = ux;
    return objs.find(c => (c.tipo === 'camion' || c.tipo === 'semi') && Math.hypot(c.x - p.x, c.y - p.y) < c.w / 2 + 3 &&
      Math.abs((c.x - p.x) * ux + (c.y - p.y) * uy) < p.w / 2) || null;
  }

  /* ---------- construcción de cada elemento ---------- */
  const ALTO_SALA = { sala: 1, camara: 1, oficina: 1, vestuario: 1, sala_maq: 1, garita: 1 };
  function construirObj(o, objs, techoBajo) {
    const t = TIPOS[o.tipo]; if (!t) return null;
    const g = new T3.Group(), tg = new T3.Group();
    const col = colorDe(o.c || t.c), alto = o.alto ?? t.alto, w = o.w, h = o.h, z0 = o.z0 ?? t.z0 ?? 0;
    const base = o.nivel === 'PA' ? NPT_PA : 0;
    g.position.set(o.x, base, o.y); g.rotation.y = -rad(o.rot);
    tg.position.copy(g.position); tg.rotation.copy(g.rotation);
    const tp = o.tipo, d3 = t.d3;
    if (d3 === 'piso' || d3 === 'zona' || d3 === 'retorno') {
      const eps = (t.capa === 0 ? .002 : .004) * (1 + (grupos.size % 7));
      if (tp === 'cesped') caja(g, 0, 0, w, h, .03, .1, mat.cesped, 2);
      else if (tp === 'playon' || tp === 'bascula') { caja(g, 0, 0, w, h, -.1, .17 + eps, mat.horm, 2); if (tp === 'bascula') caja(g, 0, 0, w - .4, h - .4, .07, .03, mat.acero, 2); }
      else if (tp === 'zona') caja(g, 0, 0, w, h, .02 + eps, .02, S1(col, { transparent: true, opacity: .32, depthWrite: false }), 0);
      else if (tp === 'senda') { caja(g, 0, 0, w, h, -.1, .16 + eps, mat.asfalto, 2); for (let x = -w / 2 + .3; x < w / 2 - .1; x += .6) caja(g, x, 0, .3, h - .2, .06 + eps, .012, mat.linea, 2); }
      else if (tp === 'retorno') {
        const R0 = w / 2, ri = Math.max(R0 - Math.min(5, R0 * .9), .1), pts = [];
        for (let i = 0; i <= 40; i++) { const a = Math.PI * i / 40; pts.push([R0 * Math.cos(a), -h / 2 + R0 * Math.sin(a)]); }
        for (let i = 40; i >= 0; i--) { const a = Math.PI * i / 40; pts.push([ri * Math.cos(a), -h / 2 + ri * Math.sin(a)]); }
        plano(g, pts, .06 + eps, mat.asfalto);
      } else {
        caja(g, 0, 0, w, h, -.1, .16 + eps, mat.asfalto, 2);
        const z = .06 + eps;
        if (tp === 'calle') for (let x = -w / 2 + 6; x < w / 2 - 3; x += 25) { cil(g, x, h / 2 + .7, 0, 8, .09, mat.estr, .06, 8); barra(g, [x, h / 2 + .7, 7.9], [x, h / 2 - 1.3, 8.1], .04, mat.estr); caja(g, x, h / 2 - 1.4, .3, .7, 8.04, .1, mat.luz, 0); }
        if (tp === 'calle') { for (let x = -w / 2 + 1; x < w / 2 - 3; x += 6) caja(g, x + 1.5, 0, 3, .14, z, .012, mat.linea, 2); caja(g, 0, -h / 2 + .3, w, .12, z, .012, mat.linea, 2); caja(g, 0, h / 2 - .3, w, .12, z, .012, mat.linea, 2); caja(g, 0, -h / 2 - .1, w, .2, -.05, .2, mat.gris, 3); caja(g, 0, h / 2 + .1, w, .2, -.05, .2, mat.gris, 3); }
        if (tp === 'estacionamiento') for (let x = -w / 2; x <= w / 2 + .01; x += 2.5) caja(g, x, -.3, .1, h - .6, z, .012, mat.linea, 2);
      }
      return { g };
    }
    if (ALTO_SALA[tp]) {
      const camara = tp === 'camara', e = camara ? .25 : .2;
      const aW = techoBajo ? Math.min(alto, NPT_PA - .35) : Math.max(alto, 2.4);
      if (base > 0) { /* oficina elevada: losa, columnas y cerramiento vidriado */
        caja(g, 0, 0, w, h, -.3, .3, mat.estr); caja(g, 0, 0, w - .1, h - .1, 0, .02, mat.alfombra, 2);
        const nx = Math.max(1, Math.round(w / 6.5)), ny = Math.max(1, Math.round(h / 6.5));
        for (let i = 0; i <= nx; i++) for (const s of [-1, 1]) { const x = -w / 2 + .15 + i * (w - .3) / nx; caja(g, x, s * (h / 2 - .15), .3, .3, -base, base - .3, mat.estr); }
        for (let j = 1; j < ny; j++) for (const s of [-1, 1]) { const y = -h / 2 + .15 + j * (h - .3) / ny; caja(g, s * (w / 2 - .15), y, .3, .3, -base, base - .3, mat.estr); }
        const pano = (cx, cy, L, horiz) => {
          caja(g, cx, cy, horiz ? L : .05, horiz ? .05 : L, .1, alto - .25, mat.vidrioC, 0);
          const n = Math.max(1, Math.round(L / 1.5));
          for (let i = 0; i <= n; i++) { const a = -L / 2 + i * L / n; caja(g, horiz ? cx + a : cx, horiz ? cy : cy + a, .07, .07, .1, alto - .25, mat.estr); }
          caja(g, cx, cy, horiz ? L : .12, horiz ? .12 : L, 0, .1, mat.estr); caja(g, cx, cy, horiz ? L + .1 : .14, horiz ? .14 : L + .1, alto - .25, .25, mat.oscuro);
        };
        pano(0, -h / 2, w, true); pano(0, h / 2, w, true); pano(-w / 2, 0, h, false); pano(w / 2, 0, h, false);
        /* interior: puestos de trabajo, sala de reuniones con tabique vidriado y plantas */
        const sala = Math.min(6, w * .3);
        caja(g, w / 2 - sala, 0, .06, h - .4, .02, alto - .3, mat.vidrioC, 0); caja(g, w / 2 - sala / 2, 0, sala * .55, Math.min(3.2, h * .35), .72, .05, mat.madOf);
        for (let y = -1; y <= 1; y += 2) for (let i = 0; i < 3; i++) cil(g, w / 2 - sala / 2 - sala * .22 + i * sala * .22, y * Math.min(2.1, h * .22), .02, .5, .22, mat.negro, .2, 10);
        for (let x = -w / 2 + 1.8; x < w / 2 - sala - 1.2; x += 3.4) for (let y = -h / 2 + 1.8; y < h / 2 - 1.2; y += 3) {
          caja(g, x, y, 1.6, .8, .72, .04, mat.madOf); [[-.65, -.33], [.65, -.33], [-.65, .33], [.65, .33]].forEach(([a, b2]) => caja(g, x + a, y + b2, .04, .04, 0, .72, mat.gris, 0));
          caja(g, x, y + .25, .55, .04, .76, .34, mat.negro); caja(g, x, y + .25, .06, .06, .76, .12, mat.gris, 0); cil(g, x, y - .62, .42, .48, .22, mat.estr, .22, 12); cil(g, x, y - .62, .05, .42, .03, mat.gris, .03, 6); cil(g, x, y - .62, 0, .05, .25, mat.gris, .25, 5); caja(g, x, y - .82, .4, .05, .5, .42, mat.estr);
        }
        [[-w / 2 + .6, -h / 2 + .6], [-w / 2 + .6, h / 2 - .6], [w / 2 - sala - .6, h / 2 - .6]].forEach(([x, y]) => { cil(g, x, y, 0, .45, .22, mat.blanco, .18, 12); const pl = new T3.Mesh(new T3.IcosahedronGeometry(.42, 0), S1('#4f7a35', { flatShading: true })); pl.position.set(x, .85, y); pl.castShadow = true; g.add(pl); });
        /* alero perimetral y parasoles horizontales en las fachadas largas */
        caja(tg, 0, 0, w + 1.6, h + 1.6, alto + .02, .18, mat.blanco); caja(tg, 0, -h / 2 - .8, w + 1.6, .08, alto - .1, .32, mat.rojo, 1); caja(tg, 0, h / 2 + .8, w + 1.6, .08, alto - .1, .32, mat.rojo, 1);
        for (const sg of [-1, 1]) for (let z = 1.2; z < alto - .3; z += .55) caja(g, 0, sg * (h / 2 + .32), w, .5, z, .04, mat.acero, 1);
        caja(tg, 0, 0, w + .2, h + .2, alto, .2, mat.cubierta); [[0, -h / 2, w + .3, .14], [0, h / 2, w + .3, .14], [-w / 2, 0, .14, h + .3], [w / 2, 0, .14, h + .3]].forEach(([a, b2, ww, hh]) => caja(tg, a, b2, ww, hh, alto + .2, .35, mat.oscuro));
        return { g, tg, ofi: true };
      }
      caja(g, 0, 0, w - .05, h - .05, 0, .03, camara ? epoxi('#9fbad0', .5) : epoxi(col), 2);
      const wm = camara ? mat.pir : mat.panel;
      const pared = (cx, cy, L, horiz) => {
        caja(g, cx, cy, horiz ? L : e, horiz ? e : L, 0, .45, mat.zocalo);
        caja(g, cx, cy, horiz ? L : e, horiz ? e : L, .45, aW - .45, wm);
        caja(g, cx, cy, horiz ? L + .04 : e + .06, horiz ? e + .06 : L + .04, aW, .12, mat.estr);
      };
      pared(0, -h / 2 + e / 2, w, true); pared(0, h / 2 - e / 2, w, true); pared(-w / 2 + e / 2, 0, h - 2 * e, false); pared(w / 2 - e / 2, 0, h - 2 * e, false);
      if (tp === 'oficina' || tp === 'garita') { caja(g, 0, -h / 2 + e / 2, w * .86, e + .04, 1.1, 1.4, mat.vidrio); caja(g, 0, h / 2 - e / 2, w * .86, e + .04, 1.1, 1.4, mat.vidrio); }
      if (camara) { for (let x = -w / 2 + 1; x < w / 2 - .5; x += 2.2) caja(g, x, -h / 2 + e + .02, .08, .02, .1, aW - .3, mat.gris, 0); }
      if (tp === 'vestuario') for (let x = -w / 2 + 1; x < w / 2 - .6; x += 1.2) caja(g, x, -h / 2 + .45, .5, .7, 0, .45, mat.blanco);
      if (!techoBajo) {
        caja(tg, 0, 0, w + .3, h + .3, aW + .12, .14, mat.cubierta); caja(tg, 0, 0, w + .1, h + .1, aW + .02, .1, mat.blanco);
        if (w * h > 150 && !camara) { const lg = w >= h, L = lg ? w : h, n = Math.floor(L / 7); for (let i = 0; i < n; i++) { const a = -L / 2 + 3.5 + i * 7; caja(tg, lg ? a : 0, lg ? 0 : a, lg ? 1.2 : (w * .7), lg ? (h * .7) : 1.2, aW + .26, .08, mat.vidrio, 0); } }
        caja(tg, 0, -h / 2, w + .32, .14, aW + .26, .45, mat.estr, 1); caja(tg, 0, h / 2, w + .32, .14, aW + .26, .45, mat.estr, 1); caja(tg, -w / 2, 0, .14, h + .32, aW + .26, .45, mat.estr, 1); caja(tg, w / 2, 0, .14, h + .32, aW + .26, .45, mat.estr, 1);
      }
      return { g, tg };
    }
    switch (tp) {
      case 'tinglado': {
        caja(g, 0, 0, w, h, 0, .12, mat.horm, 2);
        const nx = Math.max(1, Math.round(w / 6)), ny = Math.max(1, Math.round(h / 6));
        const cols = [];
        for (let i = 0; i <= nx; i++) for (const s of [-1, 1]) cols.push([-w / 2 + .2 + i * (w - .4) / nx, s * (h / 2 - .2)]);
        for (let j = 1; j < ny; j++) for (const s of [-1, 1]) cols.push([s * (w / 2 - .2), -h / 2 + .2 + j * (h - .4) / ny]);
        cols.forEach(([x, y]) => { caja(g, x, y, .22, .22, .12, alto - .12, mat.estr); caja(g, x, y, .45, .45, 0, .14, mat.horm); });
        const largo = w >= h;
        for (let i = 0; i <= (largo ? nx : ny); i++) {
          const a = largo ? -w / 2 + .2 + i * (w - .4) / nx : -h / 2 + .2 + i * (h - .4) / ny, L = largo ? h : w;
          if (largo) { barra(tg, [a, -L / 2, alto - .05], [a, 0, alto + .55], .06, mat.estr); barra(tg, [a, 0, alto + .55], [a, L / 2, alto - .05], .06, mat.estr); }
          else { barra(tg, [-L / 2, a, alto - .05], [0, a, alto + .55], .06, mat.estr); barra(tg, [0, a, alto + .55], [L / 2, a, alto - .05], .06, mat.estr); }
        }
        const m = mat.cubierta, pend = .6;
        if (largo) { const r = new T3.Mesh(new T3.BoxGeometry(w + .6, .06, h / 2 + .3), m); [-1, 1].forEach(s => { const q = r.clone(); q.position.set(0, alto + pend / 2 + .05, s * (h / 4 + .1)); q.rotation.x = s * Math.atan2(pend, h / 2); q.castShadow = q.receiveShadow = true; tg.add(q); }); }
        else { const r = new T3.Mesh(new T3.BoxGeometry(w / 2 + .3, .06, h + .6), m); [-1, 1].forEach(s => { const q = r.clone(); q.position.set(s * (w / 4 + .1), alto + pend / 2 + .05, 0); q.rotation.z = -s * Math.atan2(pend, w / 2); q.castShadow = q.receiveShadow = true; tg.add(q); }); }
        caja(tg, 0, -h / 2 - .1, w + .6, .1, alto - .25, .3, mat.rojo, 1); caja(tg, 0, h / 2 + .1, w + .6, .1, alto - .25, .3, mat.rojo, 1);
        return { g, tg };
      }
      case 'muro': caja(g, 0, 0, w, Math.max(h, .2), 0, alto, mat.horm); caja(g, 0, 0, w + .05, Math.max(h, .2) + .08, alto, .08, mat.gris); return { g };
      case 'cerco': for (let x = -w / 2; x <= w / 2 + .01; x += 2.5) cil(g, x, 0, 0, alto, .04, mat.gris); [.4, alto * .55, alto - .05].forEach(z => barra(g, [-w / 2, 0, z], [w / 2, 0, z], .015, mat.gris)); caja(g, 0, 0, w, .02, .05, alto - .1, S1('#9aa1a3', { transparent: true, opacity: .25, depthWrite: false }), 0); return { g };
      case 'columna': caja(g, 0, 0, w, h, 0, alto, mat.estr); caja(g, 0, 0, w + .25, h + .25, 0, .12, mat.horm); return { g };
      case 'puerta': caja(g, 0, 0, w, Math.max(h, .1), 0, 2.1, mat.blanco); caja(g, 0, 0, w + .1, Math.max(h, .1) + .04, 2.1, .08, mat.estr); return { g };
      case 'porton': {
        const cm = camionDe(o, objs), H = Math.min(alto, 4);
        if (cm) { /* muelle de carga: portón seccional, abrigo negro, topes, niveladora, semáforo y número */
          const sgn = Math.sign(((cm.x - o.x) * -Math.sin(rad(o.rot))) + ((cm.y - o.y) * Math.cos(rad(o.rot)))) || 1;
          caja(g, 0, 0, w, .12, 1.1, H - .2, mat.oscuro);
          for (let z = 1.5; z < H - .4; z += .5) caja(g, 0, sgn * .07, w - .1, .02, z, .03, mat.estr, 0);
          [-1, 1].forEach(l => { caja(g, l * (w / 2 + .2), sgn * .35, .4, .6, .95, H + .1, mat.lona); caja(g, l * (w / 2 - .35), sgn * .25, .26, .2, .62, .4, mat.goma); caja(g, l * (w / 2 + .2), sgn * .66, .08, .02, 1.1, H - .2, mat.amar, 0); });
          caja(g, 0, sgn * .35, w + .8, .6, H + 1.05, .35, mat.lona);
          caja(g, 0, -sgn * 1.2, w - .5, 2.4, 1.1, .04, mat.acero); caja(g, -w / 2 + .3, -sgn * 1.2, .12, 2.4, 1.14, .01, mat.peligro, 0); caja(g, w / 2 - .3, -sgn * 1.2, .12, 2.4, 1.14, .01, mat.peligro, 0);
          caja(g, w / 2 + .7, sgn * .1, .2, .14, 2.2, .55, mat.negro); cil(g, w / 2 + .7, sgn * .18, 2.5, 2.64, .06, mat.rojo); cil(g, w / 2 + .7, sgn * .18, 2.28, 2.42, .06, S1('#34d06a', { emissive: '#1a6a35' }));
          const num = (String(o.nombre || '').match(/\d+/) || [''])[0];
          if (num) cartelTxt(g, 0, sgn * .7, H + .85, .62, .5, num, '#16191b', '#f2b705', sgn > 0 ? 0 : Math.PI);
          return { g, muelle: true };
        }
        caja(g, 0, 0, w + .3, Math.max(h, .3) + .06, 0, H + .15, S1(col)); caja(g, 0, 0, w, Math.max(h, .3) + .1, 0, H, /frío|cámara|camara/i.test(o.nombre || '') ? mat.acero : mat.oscuro);
        return { g };
      }
      case 'escalera': {
        const n = Math.max(6, Math.round(alto / .18)), run = w / n;
        for (let i = 0; i < n; i++) caja(g, -w / 2 + i * run + run / 2, 0, run + .02, h, (i + 1) * alto / n - .06, .06, mat.acero);
        barra(g, [-w / 2, h / 2, 1], [w / 2, h / 2, alto + 1], .03, mat.amar); barra(g, [-w / 2, h / 2, .05], [w / 2, h / 2, alto], .07, mat.estr);
        return { g };
      }
      case 'rampa': { const s = new T3.Shape([[-w / 2, 0], [w / 2, 0], [w / 2, alto], [-w / 2, .02]].map(p => new T3.Vector2(p[0], p[1]))); const m = new T3.Mesh(new T3.ExtrudeGeometry(s, { depth: h, bevelEnabled: false }), mat.horm); m.position.z = -h / 2; m.castShadow = m.receiveShadow = true; g.add(m); return { g }; }
      case 'jaulas': {
        caja(g, 0, 0, w, h, 0, .06, mat.horm, 2);
        for (let x = -w / 2 + .7; x < w / 2 - .5; x += 1.25) for (let y = -h / 2 + .6; y < h / 2 - .4; y += .9) if (rnd() > .12) { const n = 2 + ((rnd() * 4) | 0); for (let k = 0; k < n; k++) cajon(g, x, y, .06 + k * .3, '#d9d4c6', [1.1, .28, .75]); }
        return { g };
      }
      case 'noria': {
        const zr = z0 || 2.4; caja(g, 0, 0, w, .1, zr, .12, mat.acero);
        g.updateMatrixWorld(true);
        for (let x = -w / 2 + .3; x < w / 2; x += .6) { barra(g, [x, 0, zr], [x, 0, zr - .55], .012, mat.acero); if (/sucia|colgado|eviscer|enfri/i.test(o.nombre || '') || true) aves.push(new T3.Vector3(x, zr - .85, 0).applyMatrix4(g.matrixWorld)); }
        for (let x = -w / 2 + .5; x <= w / 2; x += 3) { barra(g, [x, 0, 0], [x, 0, zr + .12], .05, mat.acero); caja(g, x, 0, .3, .3, 0, .04, mat.acero); }
        return { g };
      }
      case 'escaldador': { /* tanque de inmersión con campana de vapor */
        caja(g, 0, 0, w, h, .25, alto - .25, mat.acero); caja(g, 0, 0, w - .25, h - .25, alto - .1, .06, mat.agua, 0);
        [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b2]) => caja(g, a * (w / 2 - .15), b2 * (h / 2 - .15), .12, .12, 0, .25, mat.acero));
        caja(g, 0, 0, w + .3, h + .3, alto + 1.4, .08, mat.acero); for (const a of [-1, 1]) caja(g, a * (w / 2 + .1), 0, .05, h + .3, alto + .6, .8, mat.acero, 0);
        cil(g, w / 2 - .6, 0, alto + 1.48, alto + 3.2, .22, mat.acero); caja(g, -w / 2 - .25, 0, .4, .7, .6, 1.3, mat.gris);
        return { g };
      }
      case 'aturdidor': caja(g, 0, 0, w, h * .55, .7, .45, mat.acero); caja(g, 0, 0, w - .1, h * .45, 1.1, .05, mat.agua, 0); caja(g, 0, h * .4, w * .5, .35, 0, 1.7, mat.gris); cil(g, w * .15, h * .4 + .18, 1.5, 1.58, .05, mat.rojo); [-1, 1].forEach(a => caja(g, a * (w / 2 - .1), 0, .08, h * .5, 0, .7, mat.acero)); return { g };
      case 'desangrado': caja(g, 0, 0, w, h, 0, .9, mat.acero); caja(g, 0, 0, w - .2, h - .25, .9, .02, S1('#5a0f12', { roughness: .25 }), 0); caja(g, 0, 0, w, .05, .9, 1.4, mat.acero, 0); cil(g, w / 2 - .3, h / 2 + .4, 0, 1.1, .35, mat.acero); return { g };
      case 'desplumadora': for (const a of [-1, 1]) { caja(g, 0, a * (h / 2 - .25), w, .5, .4, alto - .4, mat.acero); for (let x = -w / 2 + .4; x < w / 2 - .2; x += .55) for (let z = .7; z < alto - .3; z += .5) { const dd = cil(g, x, a * (h / 2 - .52), 0, .06, .2, mat.goma, .2, 12); dd.position.y = z; dd.rotation.x = Math.PI / 2; } } caja(g, 0, 0, w + .1, h + .1, alto, .12, mat.acero); if (0) for (let x = -w / 2 + .45; x < w / 2 - .2; x += .7) cilH(g, x - .25, x + .25, -h / 2 - .02, alto * .55, .22, mat.gris); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => caja(g, a * (w / 2 - .1), b * (h / 2 - .1), .1, .1, 0, .4, mat.acero)); return { g };
      case 'chiller': { /* enfriador por inmersión: tanque en U con sinfín, motorreductor y descarga */
        const r = Math.min(h, alto) / 2, zc = r + .35;
        cilH(g, -w / 2, w / 2, 0, zc, r, mat.acero, 28); caja(g, 0, 0, w, h * .9, zc, .06, mat.agua, 0);
        for (let x = -w / 2 + .5; x < w / 2; x += 1.2) { caja(g, x, -r * .8, .1, .1, 0, zc, mat.acero); caja(g, x, r * .8, .1, .1, 0, zc, mat.acero); }
        cilH(g, -w / 2 - .5, w / 2 + .2, 0, zc, .07, mat.gris, 10);
        caja(g, -w / 2 - .45, 0, .5, .45, zc - .25, .5, mat.azul); cil(g, -w / 2 - .45, -.3, zc - .1, zc + .15, .18, mat.azul, .18, 14).rotation.x = Math.PI / 2;
        const ch = caja(g, w / 2 + .5, 0, 1.2, .7, zc + .2, .08, mat.acero); ch.rotation.z = -.5;
        return { g };
      }
      case 'tunel_lavado': for (const a of [-1, 1]) for (let y = -h * .3; y <= h * .3; y += h * .15) caja(g, a * (w / 2 + .03), y, .02, h * .13, .95, alto * .42, S1('#cfe4ee', { transparent: true, opacity: .45, depthWrite: false }), 0); cil(g, -w / 4, -h / 2 - .1, alto, alto + .9, .12, mat.acero); caja(g, 0, 0, w, h, .3, alto - .3, mat.acero); caja(g, -w / 2 - .02, 0, .02, h * .7, .9, alto * .4, mat.negro, 0); caja(g, w / 2 + .02, 0, .02, h * .7, .9, alto * .4, mat.negro, 0); caja(g, 0, 0, w + 3, h * .6, .85, .06, mat.acero); for (let x = -w / 2 - 1.2; x < w / 2 + 1.5; x += 2) cajon(g, x, 0, .91, '#2463a8'); return { g };
      case 'evaporador': { const zz = Math.max(z0, 2.8); caja(g, 0, 0, w, h, zz, alto, mat.blanco); for (let x = -w / 2 + h / 2; x < w / 2; x += h * 1.05) { const f = cil(g, x, -h / 2 - .01, 0, .03, h * .35, mat.negro); f.position.y = zz + alto / 2; f.rotation.x = Math.PI / 2; } return { g }; }
      case 'compresor': caja(g, 0, 0, w + .6, h + .6, 0, .15, mat.horm); caja(g, 0, 0, w, h, .15, alto - .15, mat.blanco); for (let y = -h / 2 + .15; y < h / 2; y += .12) caja(g, 0, y, w - .1, .02, .3, alto * .6, mat.gris, 0); for (let x = -w / 2 + h / 2; x < w / 2; x += h) { cil(g, x, 0, alto, alto + .08, h * .4, mat.negro, h * .4, 20); cil(g, x, 0, alto + .08, alto + .12, .08, mat.gris); } return { g };
      case 'caldera': { /* caldera humotubular horizontal con quemador y chimenea */
        const L = Math.max(w, h), r = Math.min(w, h) / 2 * .8, lg = w >= h;
        const cuerpo = cilH(g, -L / 2 + .4, L / 2, 0, r + .4, r, S1('#c9302c', { roughness: .45, metalness: .3 }), 28); if (!lg) { cuerpo.rotation.set(Math.PI / 2, 0, 0); cuerpo.position.set(0, r + .4, .2); }
        caja(g, lg ? -L / 2 + .2 : 0, lg ? 0 : -L / 2 + .2, lg ? .5 : r * 1.4, lg ? r * 1.4 : .5, .2, r * 1.6, mat.gris);
        [-1, 1].forEach(a => caja(g, lg ? a * L / 3 : 0, lg ? 0 : a * L / 3, lg ? .2 : r * 1.6, lg ? r * 1.6 : .2, 0, .45, mat.estr));
        cil(g, lg ? L / 2 - .5 : 0, lg ? 0 : L / 2 - .5, r * 2 + .3, r * 2 + 6, .22, mat.acero, .22, 14);
        return { g };
      }
      case 'tanque': { const r = Math.min(w, h) / 2;
        if (alto > 6) { /* tanque elevado sobre torre metálica */
          const zt = alto - 3; [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b2]) => cil(g, a * r * .7, b2 * r * .7, 0, zt, .1, mat.estr, .1, 8));
          for (let z = 2; z < zt; z += 2.5) [[-1, -1, 1, -1], [1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1]].forEach(([a, b2, c2, d2]) => barra(g, [a * r * .7, b2 * r * .7, z], [c2 * r * .7, d2 * r * .7, z + 2.4], .03, mat.estr));
          cil(g, 0, 0, zt, alto, r, mat.blanco, r, 28); cil(g, 0, 0, alto, alto + .5, .1, mat.gris, r, 28); caja(g, r * .7 + .2, 0, .05, .4, 0, alto, mat.gris, 0);
        } else { cil(g, 0, 0, 0, alto, r, mat.blanco, r, 28); cil(g, 0, 0, alto, alto + .3, r * .2, mat.gris, r, 28); }
        return { g }; }
      case 'pileta': { const e = .25; caja(g, 0, 0, w, h, -.4, .3, mat.horm); [[0, -h / 2 + e / 2, w, e], [0, h / 2 - e / 2, w, e], [-w / 2 + e / 2, 0, e, h], [w / 2 - e / 2, 0, e, h]].forEach(([a, b2, ww, hh]) => caja(g, a, b2, ww, hh, 0, alto, mat.horm)); caja(g, 0, 0, w - 2 * e, h - 2 * e, 0, alto - .25, S1('#56786a', { roughness: .15, metalness: .1 }), 2);
        for (let x = -w / 2; x <= w / 2 + .01; x += w / 4) cil(g, x, -h / 2, alto, alto + 1, .025, mat.amar, .025, 6); barra(g, [-w / 2, -h / 2, alto + 1], [w / 2, -h / 2, alto + 1], .025, mat.amar); return { g }; }
      case 'arco': { /* pórtico de desinfección de vehículos con picos aspersores */
        [-1, 1].forEach(a => { caja(g, a * w / 2, 0, .25, .25, 0, alto, mat.acero); for (let z = .6; z < alto; z += .7) { const pz = new T3.Mesh(new T3.SphereGeometry(.06, 8, 6), mat.negro); pz.position.set(a * (w / 2 - .18), z, 0); g.add(pz); } });
        caja(g, 0, 0, w + .25, .3, alto, .3, mat.acero); cartelTxt(g, 0, -.16, alto + .15, Math.min(w, 3.4), .32, 'DESINFECCIÓN', '#ffffff', '#0c7a84', Math.PI);
        caja(g, 0, 0, w, h * 2.5, .01, .03, S1('#3a6f7a', { roughness: .2 }), 2);
        return { g }; }
      case 'mesa': caja(g, 0, 0, w, h, .84, .05, mat.acero); caja(g, 0, 0, w - .1, h - .1, .2, .03, mat.acero, 0); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => caja(g, a * (w / 2 - .06), b * (h / 2 - .06), .05, .05, 0, .84, mat.acero)); cajon(g, -w / 4, 0, .89, '#eceff0'); cajon(g, w / 4, 0, .89, BRAND.rojo); return { g };
      case 'cinta': for (let x = -w / 2 + .15; x < w / 2; x += .25) caja(g, x, 0, .05, h, .76, .05, mat.gris, 0); caja(g, 0, 0, w, h, .82, .06, mat.negro); caja(g, 0, -h / 2, w, .05, .7, .2, mat.acero); caja(g, 0, h / 2, w, .05, .7, .2, mat.acero); for (let x = -w / 2 + .2; x < w / 2; x += 1.5) caja(g, x, 0, .06, h, 0, .72, mat.acero); return { g };
      case 'lavamanos': caja(g, 0, 0, w, h, .8, .2, mat.acero); caja(g, 0, 0, .1, .1, 0, .8, mat.acero); return { g };
      case 'balanza': case 'balanza_mesa': {
        if (tp === 'balanza') { caja(g, 0, 0, w + .2, h + .2, 0, .03, mat.lineaA, 2); caja(g, 0, 0, w, h, .02, .1, mat.acero); palletCarga(g, 0, 0, .12, 4, BRAND.rojo); }
        else { caja(g, 0, 0, w, h, .8, .08, mat.acero); caja(g, 0, 0, w * .3, h * .3, 0, .8, mat.acero); }
        cil(g, -w / 2 - .2, h / 2 + .2, 0, 1.5, .05, mat.acero); caja(g, -w / 2 - .2, h / 2 + .2, .6, .14, 1.4, .4, mat.estr);
        return { g };
      }
      case 'zorra': palletCarga(g, 0, -.2, .08, 3, '#eceff0'); caja(g, 0, h / 2 - .15, w, .3, .05, .55, mat.amar); barra(g, [0, h / 2 - .1, .3], [0, h / 2 + .5, 1.2], .035, mat.negro); return { g };
      case 'autoelevador': caja(g, 0, h * .12, w, h * .7, .25, 1.0, mat.amar); caja(g, 0, h * .3, w * .8, .5, 1.25, .6, mat.amar); caja(g, 0, -h / 2 + .55, w * .9, .12, 0, 2.6, mat.negro); caja(g, -w * .25, -h / 2 + .2, .12, .9, .08, .05, mat.negro); caja(g, w * .25, -h / 2 + .2, .12, .9, .08, .05, mat.negro); caja(g, 0, h * .05, w, 1.1, 2.1, .06, mat.negro); persona(g, 0, h * .05, .6, 0, mat.amar); return { g };
      case 'pallet': palletCarga(g, 0, 0, 0, Math.max(1, Math.round((alto - .15) / .31)), o.c ? col : BRAND.rojo); return { g };
      case 'cajones': for (let z = 0; z < alto - .05; z += .3) cajon(g, 0, 0, z, col, [w, .29, h]); return { g };
      case 'rack': {
        const n = Math.max(1, Math.round(w / 2.7)), paso = w / n;
        for (let i = 0; i <= n; i++) { const x = -w / 2 + i * paso; caja(g, x, -h / 2 + .04, .08, .08, 0, alto, mat.azul); caja(g, x, h / 2 - .04, .08, .08, 0, alto, mat.azul); }
        [.12, alto * .45, alto * .85].forEach((z, k) => { caja(g, 0, -h / 2 + .04, w, .06, z, .1, mat.amar); caja(g, 0, h / 2 - .04, w, .06, z, .1, mat.amar); for (let x = -w / 2 + .45; x < w / 2 - .3; x += .6) if (rnd() > .25) cajon(g, x, 0, z + .1, rnd() > .4 ? '#eceff0' : (o.c ? col : BRAND.rojo), [.55, .29, h * .8]); });
        return { g };
      }
      case 'subestacion': caja(g, 0, 0, w, h, 0, .3, mat.horm); [-1, 1].forEach(a => [-1, 1].forEach(b => cil(g, a * (w / 2 - .3), b * (h / 2 - .3), .3, 7.5, .14, mat.gris, .1))); caja(g, 0, 0, w * .5, h * .4, 4.8, 1.2, mat.estr); caja(g, 0, h / 2 + .8, w * .4, .6, 0, 1.7, mat.blanco); return { g };
      case 'arbol': arboles.push([o.x, o.y, Math.max(alto, 4), Math.min(w, h) / 2, false]); return { g };
      case 'alameda': { const paso = Math.max(h * 1.0, 2.2); const r = rad(o.rot); for (let a = -w / 2 + paso / 2; a <= w / 2; a += paso) arboles.push([o.x + a * Math.cos(r), o.y + a * Math.sin(r), Math.max(alto, 6) * (.85 + rnd() * .3), h / 2, true]); return { g }; }
      case 'cartel': {
        const aC = Math.max(alto, .6), prof = .25, zc = z0 || 0;
        caja(g, 0, 0, w, prof, zc, aC, mat.negro); caja(g, 0, 0, w + .1, prof + .04, zc + aC, .08, mat.rojo);
        const lg = logo3d(Math.min(w * .86, aC * .86 * LOGO.h.b[2] / LOGO.h.b[3]), .08); lg.position.set(0, zc + aC / 2, -prof / 2 - .01); lg.rotation.y = Math.PI; g.add(lg);
        if (zc > .5 && !o.adosado) [-1, 1].forEach(s => caja(g, s * w * .35, 0, .16, .16, 0, zc, mat.estr));
        return { g };
      }
      case 'camion': case 'semi': {
        const c = camion3d(tp === 'semi' ? 13.6 : 5.9), L = tp === 'semi' ? 16.5 : 8.3;
        if (/aves|jaula/i.test(o.nombre || '')) {
          c.children.forEach(m => { if (m.isMesh && m.position.x < (tp === 'semi' ? 13.6 : 5.9) + .1 && m.position.y > 1) m.visible = false; });
          const tj = lienzo(256, 128, (cc) => { cc.fillStyle = '#d9d4c6'; cc.fillRect(0, 0, 256, 128); cc.strokeStyle = '#8f887a'; cc.lineWidth = 4; for (let x = 0; x <= 256; x += 32) { cc.beginPath(); cc.moveTo(x, 0); cc.lineTo(x, 128); cc.stroke(); } for (let y = 0; y <= 128; y += 21) { cc.beginPath(); cc.moveTo(0, y); cc.lineTo(256, y); cc.stroke(); } });
          tj.repeat.set(2, 2); const jm = new T3.MeshStandardMaterial({ map: tj, roughness: .8 });
          const caj = new T3.Mesh(new T3.BoxGeometry(5.8, 2.3, 2.4), jm); caj.position.set(2.95, 2.25, 0); caj.castShadow = true; c.add(caj);
        }
        c.scale.set(w / L, 1, h / 2.5); c.position.set(-w / 2, 0, 0); g.add(c); return { g };
      }
      case 'camioneta': case 'auto': {
        const m = S1(col, { roughness: .35, metalness: .3 }); caja(g, 0, 0, w, h, .3, alto * .42, m);
        caja(g, tp === 'auto' ? -w * .05 : w * .14, 0, w * (tp === 'auto' ? .5 : .3), h * .9, .3 + alto * .42, alto * .45, mat.vidrioO);
        [-w * .32, w * .32].forEach(a => [-1, 1].forEach(sg => { const r = new T3.Mesh(new T3.CylinderGeometry(.33, .33, .22, 16), mat.goma); r.rotation.x = Math.PI / 2; r.position.set(a, .33, sg * h * .48); g.add(r); }));
        return { g };
      }
      case 'operario': case 'supervisor': case 'persona': persona(g, 0, 0, 0, 0, tp === 'operario' ? mat.rojo : tp === 'supervisor' ? mat.negro : mat.amar); return { g };
      case 'flecha': {
        const hd = Math.min(h * 1.1, w * .45), tt = h * .2, sh = new T3.Shape();
        sh.moveTo(-w / 2, -tt); sh.lineTo(w / 2 - hd, -tt); sh.lineTo(w / 2 - hd, -h / 2); sh.lineTo(w / 2, 0); sh.lineTo(w / 2 - hd, h / 2); sh.lineTo(w / 2 - hd, tt); sh.lineTo(-w / 2, tt); sh.lineTo(-w / 2, -tt);
        const geo = new T3.ShapeGeometry(sh); geo.rotateX(Math.PI / 2);
        const tx = lienzo(96, 64, (c) => { c.fillStyle = '#ffffff'; c.globalAlpha = .55; c.fillRect(0, 0, 96, 64); c.globalAlpha = 1; c.beginPath(); c.moveTo(30, 0); c.lineTo(66, 32); c.lineTo(30, 64); c.lineTo(48, 64); c.lineTo(84, 32); c.lineTo(48, 0); c.fill(); });
        const uv = geo.attributes.uv, ps = geo.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, ps.getX(i) / 1.4, ps.getZ(i) / h);
        tx.repeat.set(1, 1); cintas.push(tx);
        const m = new T3.Mesh(geo, new T3.MeshBasicMaterial({ color: col, map: tx, transparent: true, side: T3.DoubleSide, depthWrite: false, toneMapped: false })); m.position.y = .14; m.renderOrder = 3; g.add(m);
        return { g, flecha: true };
      }
      default: {
        /* equipos genéricos: acero inoxidable con tapa del color de la zona */
        const zz = z0; caja(g, 0, 0, w, h, zz, Math.max(alto - .06, .05), mat.acero); caja(g, 0, 0, w + .02, h + .02, zz + Math.max(alto - .06, .05), .06, S1(col, { roughness: .5 }));
        if (tp === 'aturdidor') caja(g, w / 2 - .2, 0, .4, h * .6, alto, .5, mat.acero);
        if (tp === 'desangrado') caja(g, 0, 0, w - .2, h - .3, alto - .1, .12, S1('#7a1414', { roughness: .3 }), 0);
        if (tp === 'eviscerado') for (let x = -w / 2 + .5; x < w / 2; x += 1) persona(g, x, -h / 2 - .45, 0, Math.PI / 2);
        return { g };
      }
    }
  }

  /* ---------- montaje de la escena ---------- */
  function iniciar() {
    T3 = window.THREE; T3.ColorManagement.legacyMode = false;
    const mob = Math.min(innerWidth, innerHeight) < 600; modesto = mob || (navigator.hardwareConcurrency || 8) <= 4;
    R3 = new T3.WebGLRenderer({ antialias: !modesto || devicePixelRatio < 2, powerPreference: 'high-performance' });
    R3.setPixelRatio(Math.min(devicePixelRatio || 1, modesto ? 1.5 : 2));
    R3.outputEncoding = T3.sRGBEncoding; R3.toneMapping = T3.ACESFilmicToneMapping; R3.toneMappingExposure = .66;
    R3.shadowMap.enabled = true; R3.shadowMap.type = T3.PCFSoftShadowMap;
    host.appendChild(R3.domElement);
    cam = new T3.PerspectiveCamera(42, 1, .5, 2400);
    ctl = new T3.OrbitControls(cam, R3.domElement);
    Object.assign(ctl, { enableDamping: true, dampingFactor: .08, maxPolarAngle: 1.545, minDistance: 4, maxDistance: 420, zoomSpeed: .9 });
    ctl.addEventListener('start', () => { vuelo = null; marcarVista(''); });
    ctl.addEventListener('change', () => { sucio = 2; });
    materiales();
    new ResizeObserver(medir).observe(host);
    let ini = null;
    R3.domElement.addEventListener('pointerdown', e => { ini = { x: e.clientX, y: e.clientY }; });
    R3.domElement.addEventListener('pointerup', e => {
      if (!ini || Math.hypot(e.clientX - ini.x, e.clientY - ini.y) > 5) return;
      const r = R3.domElement.getBoundingClientRect(), v = new T3.Vector2((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
      const rc = new T3.Raycaster(); rc.setFromCamera(v, cam);
      const cand = [...grupos.entries()].filter(([id, gg]) => gg.visible && gg.parent && gg.parent.visible).map(([, gg]) => gg);
      const hits = rc.intersectObjects(cand, true);
      let id = null;
      for (const h of hits) { let n = h.object; while (n && !n.userData.id) n = n.parent; if (!n) continue; const o = buscarObj(n.userData.id); if (o && TIPOS[o.tipo].capa === 0 && hits.some(k => { let m = k.object; while (m && !m.userData.id) m = m.parent; const q = m && buscarObj(m.userData.id); return q && TIPOS[q.tipo].capa > 0; })) continue; id = n.userData.id; break; }
      elegir3d(id);
    });
  }
  function elegir3d(id) { S.sel = id ? new Set([id]) : new Set(); if (id) S.panelFicha = true; todo(); }
  function construir() {
    if (G.raiz) { escena.remove(G.raiz); G.raiz.traverse(o => { if (o.geometry && o.geometry !== (logoGeo && logoGeo[0] && logoGeo[0][0])) o.geometry.dispose(); }); }
    if (!escena) {
      escena = new T3.Scene(); escena.fog = new T3.Fog('#cfe0ea', 220, 700);
      const cielo = new T3.Mesh(new T3.SphereGeometry(900, 32, 20), new T3.ShaderMaterial({ side: T3.BackSide, depthWrite: false, fog: false, toneMapped: false,
        vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader: 'varying vec3 d;void main(){float h=clamp(normalize(d).y,0.,1.);vec3 a=vec3(.83,.905,.945),b=vec3(.49,.71,.88),c=vec3(.20,.45,.72);vec3 k=mix(mix(a,b,smoothstep(0.,.22,h)),c,smoothstep(.18,.85,h));float s=pow(max(dot(normalize(d),normalize(vec3(.62,.62,.48))),0.),220.);gl_FragColor=vec4(k+s*.5,1.);}' }));
      escena.add(cielo);
      const amb = new T3.Scene(); amb.add(new T3.Mesh(new T3.SphereGeometry(50, 24, 16), new T3.ShaderMaterial({ side: T3.BackSide, vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 d;void main(){float h=normalize(d).y;vec3 k=h>0.?mix(vec3(.85,.9,.95),vec3(.35,.58,.85),pow(h,.6)):vec3(.34,.34,.29);gl_FragColor=vec4(k,1.);}' })));
      escena.environment = new T3.PMREMGenerator(R3).fromScene(amb, .03).texture;
      escena.add(new T3.HemisphereLight('#dcebf7', '#7d7a64', .16));
      G.sol = new T3.DirectionalLight('#fff0d4', 2.75); G.sol.castShadow = true; G.sol.shadow.mapSize.setScalar(modesto ? 2048 : 4096); G.sol.shadow.bias = -.0003; G.sol.shadow.normalBias = .05; G.sol.shadow.radius = 3;
      escena.add(G.sol, G.sol.target);
    }
    G.raiz = new T3.Group(); escena.add(G.raiz);
    ['base', 'techo', 'ofi', 'flecha'].forEach(k => { G[k] = new T3.Group(); G.raiz.add(G[k]); });
    grupos.clear(); cintas.length = 0; arboles.length = 0; aves.length = 0; lotes = {}; azar = 7;
    const objs = S.objs.filter(o => TIPOS[o.tipo]);
    /* extensión y luz */
    const ed = objs.filter(o => TIPOS[o.tipo].capa >= 1 && TIPOS[o.tipo].d3 !== 'nada' && o.tipo !== 'alameda');
    const b = ed.length ? ed.map(cajaDe).reduce((a, q) => [Math.min(a[0], q[0]), Math.min(a[1], q[1]), Math.max(a[2], q[2]), Math.max(a[3], q[3])], [1e9, 1e9, -1e9, -1e9]) : [S.predio.x0, S.predio.y0, S.predio.x1, S.predio.y1];
    centro = { x: (b[0] + b[2]) / 2, y: (b[1] + b[3]) / 2, r: Math.max(b[2] - b[0], b[3] - b[1]) / 2 + 4 };
    const p = S.predio, rr = Math.max(p.x1 - p.x0, p.y1 - p.y0) * .62;
    G.sol.position.set(centro.x + rr * .7, rr * .85, centro.y - rr * .55); G.sol.target.position.set(centro.x, 0, centro.y);
    Object.assign(G.sol.shadow.camera, { left: -rr, right: rr, top: rr, bottom: -rr, near: 5, far: rr * 3.2 }); G.sol.shadow.camera.updateProjectionMatrix();
    /* terreno */
    const suelo = new T3.Mesh(new T3.PlaneGeometry(1600, 1600), mat.pasto); suelo.geometry.attributes.uv.array.forEach((v, i, a) => a[i] = v * 1600); suelo.rotation.x = -Math.PI / 2; suelo.position.set(centro.x, -.02, centro.y); suelo.receiveShadow = true; G.base.add(suelo);
    /* oficinas elevadas: las salas que quedan debajo no llevan techo propio */
    const ofisPA = objs.filter(o => o.nivel === 'PA' && ALTO_SALA[o.tipo]).map(cajaDe);
    for (const o of ordenados()) {
      if (!TIPOS[o.tipo] || (S.nivel === 'PB' && o.nivel === 'PA')) continue;
      if (o.nivel === 'PA' && TIPOS[o.tipo].d3 === 'persona' && !ofisPA.some(q => dentroDe([o.x, o.y], q))) continue; /* nadie fuera de una oficina en planta alta */
      const bajo = o.nivel !== 'PA' && ALTO_SALA[o.tipo] && ofisPA.some(q => dentroDe([o.x, o.y], q));
      const r = construirObj(o, objs, bajo); if (!r) continue;
      r.g.userData.id = o.id;
      (r.ofi ? G.ofi : r.flecha ? G.flecha : G.base).add(r.g); grupos.set(o.id, r.g);
      if (r.tg && r.tg.children.length) { r.tg.userData.id = o.id; (r.ofi ? G.ofi : G.techo).add(r.tg); }
    }
    G.raiz.updateMatrixWorld(true);
    /* los cajones se volcaron con coordenadas de mundo */
    volcarCajones(); arbolesVolcar(); avesVolcar();
    /* rótulos */
    capaEtq.innerHTML = ''; etqs = [];
    objs.filter(o => (TIPOS[o.tipo].capa === 1 && o.verNombre !== false) || ['playon', 'estacionamiento'].includes(o.tipo)).forEach(o => {
      const el = document.createElement('button'); el.className = 'lbl3' + (o.nivel === 'PA' ? ' pa' : ''); el.textContent = o.nombre || TIPOS[o.tipo].n;
      el.style.setProperty('--c', colorDe(o.c || TIPOS[o.tipo].c)); el.setAttribute('aria-label', 'Ver ficha: ' + el.textContent);
      el.onclick = () => elegir3d(o.id);
      capaEtq.appendChild(el);
      const alto = o.nivel === 'PA' ? NPT_PA + (o.alto ?? 3) + 1 : (o.alto ?? TIPOS[o.tipo].alto) + 1.2;
      etqs.push({ id: o.id, el, pa: o.nivel === 'PA', v: new T3.Vector3(o.x, alto, o.y), w: 0, h: 0 });
    });
    aplicar(); resaltar();
  }
  function aplicar() {
    if (!G.raiz) return;
    G.ofi.visible = verOfi; G.flecha.visible = verFlujo;
    sucio = 2;
  }
  function resaltar() {
    if (!escena) return;
    if (cajaSel) { escena.remove(cajaSel); cajaSel.geometry.dispose(); cajaSel = null; }
    const ids = [...S.sel, ...selIds];
    etqs.forEach(e => e.el.classList.toggle('sel', ids.includes(e.id)));
    if (ids.length) {
      const bb = new T3.Box3(); ids.forEach(id => { const gg = grupos.get(id); if (gg) bb.expandByObject(gg); });
      if (!bb.isEmpty()) { cajaSel = new T3.Box3Helper(bb, new T3.Color(BRAND.rojo)); cajaSel.material.depthTest = false; cajaSel.renderOrder = 9; escena.add(cajaSel); }
    }
    sucio = 2;
  }

  /* ---------- vistas de cámara ---------- */
  function vistaDatos(k) {
    const { x, y, r } = centro;
    if (k === 'faena') {
      const fz = S.objs.filter(o => /zona (sucia|limpia)|recepción de jaulas/i.test(o.nombre || '') && ALTO_SALA[o.tipo] || /recepción de jaulas/i.test(o.nombre || '') && o.tipo === 'tinglado');
      if (fz.length) { const bb = fz.map(cajaDe).reduce((a, q) => [Math.min(a[0], q[0]), Math.min(a[1], q[1]), Math.max(a[2], q[2]), Math.max(a[3], q[3])]); const fx = (bb[0] + bb[2]) / 2, fy = (bb[1] + bb[3]) / 2, rr = Math.max(bb[2] - bb[0], bb[3] - bb[1]) / 2;
        return { p: [fx + rr * .25, rr * .7, fy + rr * .95], t: [fx, 0, fy], corte: true, ofi: false }; }
    }
    if (k === 'oficinas') {
      const of = S.objs.filter(o => o.nivel === 'PA' && ALTO_SALA[o.tipo]).sort((a, b) => (/control/i.test(b.nombre || '') - /control/i.test(a.nombre || '')) || b.w * b.h - a.w * a.h)[0];
      if (of) { const cm = S.objs.filter(o => o.tipo === 'camion'), tx = cm.length ? cm.reduce((a, o) => a + o.x, 0) / cm.length : centro.x, ty = cm.length ? cm.reduce((a, o) => a + o.y, 0) / cm.length : centro.y;
        let dx = tx - of.x, dy = ty - of.y; const L = Math.hypot(dx, dy) || 1; dx /= L; dy /= L;
        const b = cajaDe(of), px = of.x - dx * Math.min(b[2] - b[0], b[3] - b[1]) * .3, py = of.y - dy * Math.min(b[2] - b[0], b[3] - b[1]) * .3;
        return { p: [px, NPT_PA + 1.65, py], t: [px + dx * 20, NPT_PA - 2, py + dy * 20], corte: false, ofi: true, fov: 72 }; }
    }
    if (k === 'ofiplanta') { /* desde la oficina elevada, mirando la planta de producción lindera */
      const ofs = S.objs.filter(o => o.nivel === 'PA' && ALTO_SALA[o.tipo]);
      let mejor = null;
      ofs.forEach(of => { const a = cajaDe(of); S.objs.filter(o => o.nivel !== 'PA' && ALTO_SALA[o.tipo] && o.tipo !== 'camara').forEach(sa => {
        const b = cajaDe(sa), ox = Math.min(a[2], b[2]) - Math.max(a[0], b[0]), oy = Math.min(a[3], b[3]) - Math.max(a[1], b[1]);
        if (ox > -1 && oy > -1 && !(ox > 1 && oy > 1)) { const sc = sa.w * sa.h + (/control/i.test(of.nombre || '') ? 5000 : 0); if (!mejor || sc > mejor.sc) mejor = { of, sa, a, b, sc }; } }); });
      if (mejor) {
        const { a, b } = mejor, cx = (Math.max(a[0], b[0]) + Math.min(a[2], b[2])) / 2, cy = (Math.max(a[1], b[1]) + Math.min(a[3], b[3])) / 2;
        let dx = (b[0] + b[2]) / 2 - cx, dy = (b[1] + b[3]) / 2 - cy; const L = Math.hypot(dx, dy) || 1; dx /= L; dy /= L;
        const px = cx + dx * 0.6, py = cy + dy * 0.6;
        return { p: [px, NPT_PA + 1.9, py], t: [px + dx * 13, 0.4, py + dy * 13], corte: true, ofi: true, fov: 70 };
      }
    }
    if (k === 'aerea') return { p: [x, r * 2.35, y + .01], t: [x, 0, y], corte: null };
    if (k === 'interior') return { p: [x + r * .5, r * 1.2, y + r * 1.15], t: [x, 0, y - r * .05], corte: true, ofi: false };
    if (k === 'fachada') {
      const cs = S.objs.filter(o => o.tipo === 'camion' || o.tipo === 'semi');
      const pt = S.objs.filter(o => o.tipo === 'porton' && camionDe(o, S.objs));
      if (pt.length) {
        const cx = pt.reduce((a, o) => a + o.x, 0) / pt.length, cy = pt.reduce((a, o) => a + o.y, 0) / pt.length;
        const c = camionDe(pt[0], S.objs); let dx = c.x - pt[0].x, dy = c.y - pt[0].y; const L = Math.hypot(dx, dy) || 1; dx /= L; dy /= L;
        const px = -dy, py = dx, tapa = (x, y) => S.objs.some(o => (o.tipo === 'alameda' || o.tipo === 'tinglado') && dentroDe([x, y], cajaDe(o)));
        let mejor = null;
        for (const d of [12, 18, 26]) for (const s of [-1, 1]) { const x = cx + dx * d + s * px * 30, y = cy + dy * d + s * py * 30; if (!mejor && !tapa(x, y)) mejor = [x, y]; }
        if (!mejor) mejor = [cx + dx * 12 - px * 30, cy + dy * 12 - py * 30];
        return { p: [mejor[0], 8.5, mejor[1]], t: [cx + dx * 3, 3.5, cy + dy * 3], corte: false, ofi: true };
      }
      if (cs.length) return { p: [cs[0].x + 30, 9, cs[0].y + 24], t: [cs[0].x, 3, cs[0].y], corte: false, ofi: true };
    }
    return { p: [x + r * 1.0, r * 1.2, y + r * 1.65], t: [x, 0, y + r * .05], corte: false, ofi: true };
  }
  function marcarVista(k) { if (!k && (vistaAct === 'oficinas' || vistaAct === 'ofiplanta')) { cam.fov = cam.aspect < 1 ? 52 : 42; cam.updateProjectionMatrix(); ctl.minDistance = 4; } vistaAct = k; document.querySelectorAll('#vistas3d button[data-v]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === k)); }
  function irVista(k, inst) {
    const v = vistaDatos(k); marcarVista(k);
    if (v.corte !== null && v.corte !== corte) ponerCorte(v.corte);
    if (v.ofi != null) { verOfi = v.ofi; }
    cam.fov = v.fov || (cam.aspect < 1 ? 52 : 42); cam.updateProjectionMatrix(); ctl.minDistance = v.fov ? .3 : 4;
    sinc();
    const est = cam.aspect < 1 ? 1.75 - cam.aspect * .75 : 1;
    const t = new T3.Vector3(v.t[0], v.t[1], v.t[2]), p = new T3.Vector3(v.p[0], v.p[1], v.p[2]);
    if (k !== 'fachada' && k !== 'oficinas' && k !== 'ofiplanta') p.sub(t).multiplyScalar(est).add(t);
    if (inst || quieto) { cam.position.copy(p); ctl.target.copy(t); ctl.update(); sucio = 2; return; }
    vuelo = { p0: cam.position.clone(), t0: ctl.target.clone(), p, t, ini: performance.now(), dur: 1400 };
  }
  function ponerCorte(on) { corte = on; sinc(); }
  function sinc() {
    const set = (id, on) => { const b = document.getElementById(id); if (b) b.setAttribute('aria-pressed', on); };
    set('v-corte', corte); set('v-ofi', verOfi); set('v-flujo', verFlujo); set('v-rotulos', verLbl);
    aplicar();
  }
  function restablecer() { verFlujo = true; verLbl = true; verOfi = true; ponerCorte(false); irVista('iso'); }

  /* ---------- cuadro a cuadro: solo dibuja cuando algo cambia ---------- */
  const suave = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
  function cuadro(t) {
    raf = requestAnimationFrame(cuadro);
    const dt = Math.min(.05, (t - ult) / 1000 || 0), dtR = Math.min(.3, (t - ult) / 1000 || 0); ult = t;
    let cambia = sucio > 0; sucio = Math.max(0, sucio - 1);
    if (vuelo) { const k = Math.min(1, (t - vuelo.ini) / vuelo.dur), e = suave(Math.max(0, k)); cam.position.lerpVectors(vuelo.p0, vuelo.p, e); ctl.target.lerpVectors(vuelo.t0, vuelo.t, e); if (k >= 1) vuelo = null; cambia = true; }
    const obj = corte ? 1 : 0; if (kCorte !== obj) { kCorte = quieto ? obj : Math.abs(obj - kCorte) < .02 ? obj : Math.min(1, Math.max(0, kCorte + Math.sign(obj - kCorte) * dtR * 1.2)); cambia = true; }
    if (G.techo) { const kk = suave(kCorte); G.techo.position.y = kk * 30; G.techo.visible = kCorte < 1; G.techo.children.forEach(m => m.traverse(n => { if (n.material && n.material.transparent !== undefined) { } })); }
    if (animar && G.flecha && G.flecha.visible && cintas.length) { cintas.forEach(c => c.offset.x -= dt * .9); cambia = true; }
    if (ctl.update()) cambia = true;
    if (!cambia) return;
    R3.render(escena, cam); rotulos();
  }
  function rotulos() {
    const w = host.clientWidth, h = host.clientHeight, v = new T3.Vector3(), usados = [];
    const sel = new Set([...S.sel, ...selIds]);
    const lista = etqs.slice().sort((a, b) => sel.has(b.id) - sel.has(a.id));
    lista.forEach(e => {
      const es = sel.has(e.id);
      let on = verLbl && (es || !e.pa || verOfi);
      if (on) {
        v.copy(e.v); if (corte && !e.pa) v.y = Math.min(v.y, 7);
        if (!es && cam.position.distanceTo(v) > centro.r * 3.4) on = false;
        v.project(cam); on = on && v.z < 1 && Math.abs(v.x) < 1.02 && v.y < .9 && v.y > -.85;
      }
      if (!on) { e.el.style.display = 'none'; return; }
      e.el.style.display = '';
      if (!e.w) { e.w = e.el.offsetWidth; e.h = e.el.offsetHeight; }
      const x = (v.x + 1) / 2 * w; let y = (1 - v.y) / 2 * h - 10;
      const choca = () => usados.find(u => Math.abs(u.x - x) < (u.w + e.w) / 2 + 6 && Math.abs(u.y - y) < e.h + 4);
      for (let k = 0; k < 3; k++) { const c = choca(); if (!c) break; y = c.y - e.h - 6; }
      if (!es && choca()) { e.el.style.display = 'none'; return; }
      usados.push({ x, y, w: e.w });
      e.el.style.transform = `translate(${(x - e.w / 2).toFixed(1)}px,${(y - e.h).toFixed(1)}px)`;
    });
  }
  function medir() { const w = host.clientWidth, h = host.clientHeight; if (!w || !h || !R3) return; R3.setSize(w, h); cam.aspect = w / h; if (vistaAct !== 'oficinas' && vistaAct !== 'ofiplanta') cam.fov = w / h < 1 ? 52 : 42; cam.updateProjectionMatrix(); etqs.forEach(e => e.w = 0); sucio = 2; }
  const visible3 = () => !$('#vista-3d').hidden;
  let tRef = 0;
  function mostrar() {
    if (!listo) {
      if (pend) return; pend = true;
      aviso3.hidden = false; aviso3.textContent = 'Cargando modelo…';
      if (!window.THREE || !THREE.OrbitControls || !THREE.SVGLoader) { aviso3.textContent = 'No se pudo iniciar el motor 3D. El plano 2D sigue disponible.'; return; }
      setTimeout(() => {
        try { iniciar(); construir(); listo = true; aviso3.hidden = true; medir(); irVista('iso', true); }
        catch (err) { console.error(err); aviso3.textContent = 'Este navegador no pudo iniciar la vista 3D (WebGL). El plano 2D sigue disponible.'; return; }
        arrancar();
      }, 30);
      return;
    }
    arrancar();
  }
  function arrancar() { if (!activo) { activo = true; medir(); ult = performance.now(); raf = requestAnimationFrame(cuadro); } }
  function ocultar() { activo = false; cancelAnimationFrame(raf); }
  function cambio() { if (!listo) return; clearTimeout(tRef); tRef = setTimeout(() => { construir(); }, 260); }
  function captura() {
    if (!listo) return Promise.resolve(null);
    R3.render(escena, cam); rotulos();
    const src = R3.domElement, c = document.createElement('canvas'); c.width = src.width; c.height = src.height;
    const g = c.getContext('2d'); g.drawImage(src, 0, 0);
    const k = src.width / host.clientWidth;
    etqs.forEach(e => {
      if (e.el.style.display === 'none') return;
      const mm = /translate\(([-\d.]+)px,([-\d.]+)px\)/.exec(e.el.style.transform); if (!mm) return;
      const x = +mm[1] * k, y = +mm[2] * k, sel = e.el.classList.contains('sel');
      g.font = `600 ${12.5 * k}px "Source Sans 3", sans-serif`;
      const ww = g.measureText(e.el.textContent).width + 27 * k, hh = 21 * k;
      g.fillStyle = sel ? BRAND.rojo : 'rgba(255,255,255,.93)'; g.beginPath(); if (g.roundRect) g.roundRect(x, y, ww, hh, hh / 2); else g.rect(x, y, ww, hh); g.fill();
      g.fillStyle = sel ? '#ffffff' : (e.el.style.getPropertyValue('--c') || '#888'); g.beginPath(); g.arc(x + 12 * k, y + hh / 2, 4 * k, 0, 7); g.fill();
      g.fillStyle = sel ? '#ffffff' : '#1b1b1a'; g.textBaseline = 'middle'; g.fillText(e.el.textContent, x + 21 * k, y + hh / 2 + .5 * k);
    });
    return new Promise(ok => {
      const fin = () => c.toBlob(ok, 'image/png'), im = new Image();
      im.onload = () => { const hh = 40 * k, ww = hh * LOGO.h.b[2] / LOGO.h.b[3], p = 12 * k; g.fillStyle = 'rgba(255,255,255,.95)'; g.fillRect(p, c.height - hh - 3 * p, ww + 2 * p, hh + 2 * p); g.drawImage(im, 2 * p, c.height - hh - 2 * p, ww, hh); g.fillStyle = BRAND.rojo; g.fillRect(p, c.height - p - 4 * k, ww + 2 * p, 4 * k); fin(); };
      im.onerror = fin; im.src = logoURI('h', BRAND.rojo, BRAND.negro, BRAND.rojoOsc);
    });
  }
  /* controles */
  const on = (id, f) => { const b = document.getElementById(id); if (b) b.onclick = () => { f(); sinc(); }; };
  on('v-corte', () => ponerCorte(!corte));
  on('v-ofi', () => { verOfi = !verOfi; });
  on('v-flujo', () => { verFlujo = !verFlujo; });
  on('v-rotulos', () => { verLbl = !verLbl; });
  document.querySelectorAll('#vistas3d button[data-v]').forEach(b => b.onclick = () => listo && irVista(b.dataset.v));
  on('v-reset', () => listo && restablecer());
  return {
    mostrar, ocultar, cambio, captura,
    resaltar: () => { if (listo) resaltar(); },
    marcar(ids) { selIds = new Set(ids || []); if (listo) resaltar(); },
    vista(k) { if (listo && k) irVista(k); },
    anim(v) { animar = !!v; sucio = 2; },
    get listo() { return listo; }
  };
})();
