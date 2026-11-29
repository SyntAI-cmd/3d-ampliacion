import base64, re, sys, os
H = os.path.dirname(os.path.abspath(__file__))
NPM = os.path.join(H, '..', 'npm3', 'node_modules')
ORIG = '/home/user/3d-ampliacion/plano-ampliacion-original.html'
OUT = '/home/user/3d-ampliacion/el-pollito-casero-anteproyecto.html'

lineas = open(ORIG, encoding='utf-8').read().split('\n')
def L(a, b): return '\n'.join(lineas[a - 1:b])

def rep(txt, a, b, n=1):
    c = txt.count(a)
    if c != n:
        sys.exit(f'Reemplazo fallido ({c}): {a[:90]!r}')
    return txt.replace(a, b)

logo = L(223, 225)
datos = L(227, 507)
plano = L(508, 876)
modelo = L(878, 1624)
plano_css = L(122, 169)

# ---------------- datos ----------------
datos = rep(datos, """const CAPAS = [
  { id: 'pb',    nombre: 'Planta Baja', on: true },
  { id: 'pa',    nombre: 'Planta Alta', on: false },
  { id: 'flujo', nombre: 'Flujo Logístico', on: true },
  { id: 'circ',  nombre: 'Circulación de Camiones', on: true },
  { id: 'vis',   nombre: 'Visuales desde Oficinas', on: false },
  { id: 'cotas', nombre: 'Cotas y ejes', on: true }
];""", """const CAPAS = [
  { id: 'pb',    nombre: 'Planta baja', on: true, c: '--z-bal' },
  { id: 'pa',    nombre: 'Planta alta / oficinas', on: false, c: '--z-ofi' },
  { id: 'flujo', nombre: 'Flujo logístico', on: true, c: '--f2' },
  { id: 'circ',  nombre: 'Circulación de camiones', on: true, c: '--ci' },
  { id: 'cotas', nombre: 'Cotas y ejes', on: true, c: '--tinta2' },
  { id: 'vis',   nombre: 'Visuales desde oficinas', on: false, c: '--ce' }
];""")
datos = rep(datos, "f2: 'Balanzas a zona de carga',", "f2: 'Balanzas a expedición',")
datos = rep(datos, "f3: 'Zona de carga a camiones',", "f3: 'Expedición a camiones',")
datos = rep(datos, "f4: 'Cajones: sucios, lavado, limpios'", "f4: 'Cajones: sucios, lavado, escurrido, limpios'")

# ---------------- plano 2D ----------------
plano = rep(plano, "s += T(12.6, 9.4, 'BALANZAS Y', 'tz') + T(12.6, 10.6, 'PREPARACIÓN', 'tz');", "s += T(13.4, 1.75, 'BALANZAS Y PREPARACIÓN', 'tz');")
plano = rep(plano, "s += T(37.75, y + 1.42, 'PORTÓN ' + (i + 1), 'tmin');", "s += T(37.6, y - 1.42, 'PORTÓN ' + (i + 1), 'tmin');")
plano = rep(plano, "s += T(14.6, 28.95, 'LAVADO Y ACOPIO DE CAJONES', 'tz2') + T(14.6, 29.7, 'Tinglado existente, ampliado', 'ts');",
            "s += T(13.2, 28.95, 'LAVADO Y ACOPIO DE CAJONES', 'tz2') + T(13.2, 29.7, 'Tinglado existente, ampliado', 'ts');")
plano = rep(plano, "s += T(36.3, 28.9, 'Sucios', 'tmin') + T(41.9, 28.3, 'PORTÓN', 'tz2 ti')", "s += T(41.9, 28.3, 'PORTÓN', 'tz2 ti')")
plano = rep(plano, "s += R(24, 29.2, 31.4, 31.4, 'equipo') + L(24, 30.3, 31.4, 30.3, 'fino') + R(26, 29.2, 29.4, 31.4, 'equipo2');",
"""s += R(24, 29.2, 31.4, 31.4, 'equipo') + L(24, 30.3, 31.4, 30.3, 'fino') + R(26, 29.2, 29.4, 31.4, 'equipo2');
    /* escurrido y secuencia: sucios, lavado, escurrido, limpios */
    s += R(20.6, 29.3, 23.6, 31.3, 'escurre'); for (let x = 21.1; x < 23.5; x += .5) s += L(x, 29.3, x, 31.3, 'fino');
    const etapa = (x, y, n, t) => `<circle cx="${u(x)}" cy="${u(y)}" r="${u(.42)}" class="etapaC"/><text x="${u(x)}" y="${u(y)}" class="etapaN">${n}</text><text x="${u(x + .62)}" y="${u(y)}" class="t tmin ti">${t}</text>`;
    s += etapa(34.4, 28.55, 1, 'Sucios') + etapa(25.0, 28.55, 2, 'Lavado') + etapa(20.0, 28.55, 3, 'Escurrido') + etapa(21.0, 32.0, 4, 'Limpios');""")
plano = rep(plano, """  return {
    vista: n => irA(VISTAS[n]), zoom,
    marcar(id) { svg.querySelectorAll('.zona').forEach(z => z.classList.toggle('sel', z.dataset.id === id)); svg.classList.toggle('haySel', !!id); },""",
"""  const cajaDe = ids => {
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    ids.forEach(id => { const s = zona(id); if (s) [s.poli, s.poli2].forEach(p => p && p.forEach(([x, y]) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); })); });
    return x0 < 1e9 ? [x0, y0, x1, y1] : null;
  };
  return {
    vista: n => irA(VISTAS[n]), zoom,
    marcar(ids) { const set = new Set((ids || []).filter(Boolean)); svg.querySelectorAll('.zona').forEach(z => z.classList.toggle('sel', set.has(z.dataset.id))); svg.classList.toggle('haySel', set.size > 0); },
    encuadrar(ids) {
      const c = cajaDe(ids); if (!c) return;
      const b = svg.getBoundingClientRect(), ar = b.width && b.height ? b.width / b.height : 1.6, m = 5;
      const W = Math.max(c[2] - c[0] + 2 * m, (c[3] - c[1] + 2 * m) * ar, 30), Hh = W / ar;
      irA([(c[0] + c[2]) / 2 - W / 2, (c[1] + c[3]) / 2 - Hh / 2, W, Hh]);
    },
    mostrar(ids) {
      const c = cajaDe(ids); if (!c) return;
      const v = vb.map(n => n / K), cx = (c[0] + c[2]) / 2, cy = (c[1] + c[3]) / 2;
      if (cx > v[0] && cx < v[0] + v[2] && cy > v[1] && cy < v[1] + v[3]) return;
      irA([cx - v[2] / 2, cy - v[3] / 2, v[2], v[3]]);
    },
    foco(t) {
      svg.querySelectorAll('#capa-flujo .flujo').forEach(p => p.classList.toggle('foco', !!t && p.classList.contains(t)));
      svg.querySelectorAll('#capa-flujo .paso').forEach(g => g.classList.toggle('foco', !!t && !!g.querySelector('.mk-' + t)));
      if (t) svg.setAttribute('data-foco', t); else svg.removeAttribute('data-foco');
    },
    anim(on) { svg.classList.toggle('pausa', !on); },
    contenido(o) {
      const cl = svg.cloneNode(true);
      cl.querySelectorAll('.capa.off').forEach(n => n.remove());
      cl.querySelectorAll('.sel,.foco').forEach(n => n.classList.remove('sel', 'foco'));
      if (o && o.sinEscala) { const e = cl.querySelector('#escala'); if (e) e.remove(); }
      return { inner: cl.innerHTML, vb: VISTAS.planta.map(u), conPA: svg.classList.contains('conPA') };
    },""")

# ---------------- modelo 3D ----------------
m = modelo
m = rep(m, "  let T3, escena, camara,", "  let sucio = 2, animar = !quieto, selIds = new Set(), focoT = null;\n  const cintasT = [];\n  let T3, escena, camara,")
m = rep(m, "rojo: S({ color: '#b11e22', roughness: .42, envMapIntensity: .5 }),", "rojo: S({ color: BRAND.rojo, roughness: .42, envMapIntensity: .5 }), rojoOsc: S({ color: BRAND.rojoOsc, roughness: .42, envMapIntensity: .5 }),")
m = rep(m, "nombre: S({ color: '#141414', roughness: .45, envMapIntensity: .5 }),", "nombre: S({ color: BRAND.negro, roughness: .45, envMapIntensity: .5 }),")
m = rep(m, "g.fillStyle = '#b11e22'; g.beginPath(); g.moveTo(0, 392);", "g.fillStyle = BRAND.rojo; g.beginPath(); g.moveTo(0, 392);")
m = rep(m, "imagen(logoURI('h', '#af1e24', '#141414', '#9f1c1b', 964), dib);", "imagen(logoURI('h', BRAND.rojo, BRAND.negro, BRAND.rojoOsc, 964), dib);")
m = rep(m, "imagen(logoURI('i', '#af1e24', 0, 0, 256)", "imagen(logoURI('i', BRAND.rojo, 0, 0, 256)")
m = rep(m, "const datos = new T3.SVGLoader().parse(logoSVG('h', '#af1e24', '#141414', '#9f1c1b'));", "const datos = new T3.SVGLoader().parse(logoSVG('h', BRAND.rojo, BRAND.negro, BRAND.rojoOsc));")
m = rep(m, "const hex = p.userData.style.fill, m = hex === '#141414' ? mat.nombre : mat.rojo;", "const hex = String(p.userData.style.fill).toLowerCase(), m = hex === BRAND.negro ? mat.nombre : hex === BRAND.rojoOsc ? mat.rojoOsc : mat.rojo;")
m = rep(m, "calco(G.sup, -.32, 10.0, 5.55, 2.7, '#af1e24', -Math.PI / 2);", "calco(G.sup, -.32, 10.0, 5.55, 2.7, BRAND.rojo, -Math.PI / 2);")
# tinglado: escurrido y carteles de etapa
m = rep(m, "    /* rampa de cajones limpios */", """    /* escurrido y carteles de etapa: sucios, lavado, escurrido, limpios */
    caja(b, 20.6, 29.3, 23.6, 31.3, .15, .2, mat.acero);
    for (let i = 0; i < 4; i++) { const x = 20.75 + i * .9; caja(b, x, 29.4, x + .05, 31.2, .2, 1.25, mat.acero); }
    plancha(b, [[20.7, 29.4, 1.35], [23.5, 29.4, .98], [23.5, 31.2, .98], [20.7, 31.2, 1.35]], .04, mat.acero);
    cajon(21.25, 30.0, 1.32, 'b'); cajon(22.05, 30.6, 1.22, 'b'); cajon(22.9, 29.95, 1.1, 'b');
    [[35.6, '1  SUCIOS', '#56606b'], [27.7, '2  LAVADO', '#0c7a84'], [22.1, '3  ESCURRIDO', '#0c7a84'], [14.5, '4  LIMPIOS', '#22793f']].forEach(([x, t, c]) => {
      cartel(G.ting, x, 33.42, 3.5, 2.5, .52, txt(t, '#ffffff', c, .56), 0, 200);
      barra(G.ting, [x - .95, 33.42, 3.76], [x - .95, 33.42, 4.27], .015, mat.estr); barra(G.ting, [x + .95, 33.42, 3.76], [x + .95, 33.42, 4.27], .015, mat.estr);
    });
    /* rampa de cajones limpios */""")
# flujos con foco por etapa
m = rep(m, """    FLUJOS.forEach(f => cinta(G.flujo, f.p, col[f.t], .62, 1.2, f.t === 'f4' ? .06 : .09));
    cinta(G.circ, RUTA_INGRESO, '#ff7a1a', 1.1, 2.5, .05); cinta(G.circ, RUTA_EGRESO, '#8a5cf0', 1.1, 2.5, .06);""",
"""    FLUJOS.forEach(f => { const n0 = G.flujo.children.length; cinta(G.flujo, f.p, col[f.t], .62, 1.2, f.t === 'f4' ? .06 : .09); G.flujo.children.slice(n0).forEach(o => { o.userData.t = f.t; cintasT.push(o); }); });
    cinta(G.circ, RUTA_INGRESO, '#8a5cf0', 1.1, 2.5, .05); cinta(G.circ, RUTA_EGRESO, '#e0559f', 1.1, 2.5, .06);
  }
  function enfocar(t) {
    cintasT.forEach(o => { o.material.opacity = !t || o.userData.t === t ? 1 : .1; });
    G.circ.children.forEach(o => { o.material.opacity = !t || t === 'circ' ? 1 : .22; });
    sucio = 2;""")
m = rep(m, "const b = document.createElement('button'); b.className = 'lbl'; b.textContent = s.nombre;",
           "const b = document.createElement('button'); b.className = 'lbl'; b.textContent = s.nombre; b.style.setProperty('--c', color); b.setAttribute('aria-label', 'Ver ficha: ' + s.nombre);")
# vistas
m = rep(m, """    iso:     { n: 'Vista Isométrica General', p: [88, 66, 44], t: [34, 15, 1], corte: false },
    fachada: { n: 'Fachada Principal', p: [60.3, 43, 5.6], t: [43.4, 11, 4.6], corte: false },
    interior:{ n: 'Interior Operativo', p: [46, 50, 33], t: [22.5, 12.5, 0], corte: true },
    aerea:   { n: 'Vista Aérea', p: [30, 23.5, 98], t: [30, 19, 0], corte: null },""",
"""    iso:     { n: 'Isométrica', p: [92, 70, 50], t: [32, 16, 1], corte: false, ofi: true },
    fachada: { n: 'Fachada', p: [62, 44, 6.4], t: [43.4, 11, 4.4], corte: false, ofi: true },
    interior:{ n: 'Interior', p: [48, 54, 38], t: [20.5, 14, 0], corte: true, ofi: false },
    aerea:   { n: 'Aérea', p: [31, 24.5, 108], t: [31, 19.5, 0], corte: null },""")
m = rep(m, "    const v = VISTAS[k]; marcarVista(k); fovObj = v.fov || 0; dentro = !!v.fov; if (dentro) { verOfi = true; } \n    ctrl.minDistance = dentro ? .5 : 5;\n    if (v.corte !== null && v.corte !== corte) ponerCorte(v.corte);",
           "    const v = VISTAS[k]; if (!v) return; marcarVista(k); fovObj = v.fov || 0; dentro = !!v.fov; if (dentro) verOfi = true; else if (v.ofi != null) verOfi = v.ofi;\n    ctrl.minDistance = dentro ? .5 : 5;\n    if (v.corte !== null && v.corte !== corte) ponerCorte(v.corte); sinc(); sucio = 2;")
m = rep(m, "  function marcarVista(k) { document.querySelectorAll('#vistas3d button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === k)); }",
           "  function marcarVista(k) { document.querySelectorAll('#vistas3d button[data-v]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === k)); const s = document.getElementById('v3-ofi'); if (s) s.value = k && k.startsWith('of') ? k : ''; }")
m = rep(m, "    corte = on; verOfi = !on; G.caps.visible = on; sinc();", "    corte = on; G.caps.visible = on; sinc(); sucio = 2;")
m = rep(m, "    G.flujo.visible = verFlujo && corte; G.circ.visible = verCirc;", "    G.flujo.visible = verFlujo && corte; G.circ.visible = verCirc; sucio = 2;")
i = m.index('  function controles() {'); j = m.index('  /* ---------- montaje ---------- */')
m = m[:i] + """  function controles() {
    const on = (id, f) => { document.getElementById(id).onclick = () => { f(); sinc(); }; };
    on('c3-corte', () => ponerCorte(!corte));
    on('c3-ofi', () => { verOfi = !verOfi; });
    on('c3-flujo', () => { if (!corte) { verFlujo = true; irVista('interior'); } else verFlujo = !verFlujo; });
    on('c3-circ', () => { verCirc = !verCirc; });
    on('c3-lbl', () => { verLbl = !verLbl; });
    document.querySelectorAll('#vistas3d button[data-v]').forEach(b => b.onclick = () => irVista(b.dataset.v));
    const sel = document.getElementById('v3-ofi');
    sel.innerHTML = '<option value="">Desde oficinas…</option>' + Object.entries(VISTAS).filter(([k]) => k.startsWith('of')).map(([k, v]) => `<option value="${k}">${v.n.replace('Oficina: ', '')}</option>`).join('');
    sel.onchange = () => { if (sel.value) irVista(sel.value); };
    document.getElementById('v3-reset').onclick = restablecer;
  }
  function restablecer() { verFlujo = true; verCirc = false; verLbl = true; ponerCorte(false); verOfi = true; irVista('iso'); sinc(); }

""" + m[j:]
# calidad según equipo
m = rep(m, "    const mob = Math.min(innerWidth, innerHeight) < 600;\n    rend = new T3.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });\n    rend.setPixelRatio(Math.min(devicePixelRatio || 1, mob ? 1.5 : 2));",
           "    const mob = Math.min(innerWidth, innerHeight) < 600, modesto = mob || (navigator.hardwareConcurrency || 8) <= 4;\n    rend = new T3.WebGLRenderer({ antialias: !modesto || devicePixelRatio < 2, powerPreference: 'high-performance' });\n    rend.setPixelRatio(Math.min(devicePixelRatio || 1, modesto ? 1.5 : 2));")
m = rep(m, "sol.shadow.mapSize.setScalar(mob ? 2048 : 4096);", "sol.shadow.mapSize.setScalar(modesto ? 2048 : 4096);")
m = rep(m, "    ctrl.addEventListener('start', () => { vuelo = null; marcarVista(''); });", "    ctrl.addEventListener('start', () => { vuelo = null; marcarVista(''); });\n    ctrl.addEventListener('change', () => { sucio = 2; });")
# sin camión en movimiento: la maniobra no está verificada
m = re.sub(r"\n    /\* camión en recorrido \*/.*?largo = curva\.getLength\(\);", "", m, flags=re.S)
m = rep(m, "    rend.setSize(w, h); camara.aspect = w / h;", "    sucio = 2; rend.setSize(w, h); camara.aspect = w / h;")
i = m.index('  function cuadro(t) {'); j = m.index('  function pintar(id) {')
m = m[:i] + """  function cuadro(t) {
    rafId = requestAnimationFrame(cuadro);
    const dt = Math.min(.05, (t - ult) / 1000 || 0), dtR = Math.min(.3, (t - ult) / 1000 || 0); ult = t;
    let cambia = sucio > 0; sucio = Math.max(0, sucio - 1);
    const fq = fovObj || fovBase; if (Math.abs(camara.fov - fq) > .05) { camara.fov += (fq - camara.fov) * (quieto ? 1 : Math.min(1, dt * 3.2)); camara.updateProjectionMatrix(); cambia = true; }
    if (vuelo) { const k = Math.min(1, (t - vuelo.ini) / vuelo.dur), e = suave(Math.max(0, k)); camara.position.lerpVectors(vuelo.p0, vuelo.p, e); ctrl.target.lerpVectors(vuelo.t0, vuelo.t, e); if (k >= 1) vuelo = null; cambia = true; }
    const obj = corte ? 1 : 0; if (kCorte !== obj) { kCorte = Math.abs(obj - kCorte) < .02 ? obj : Math.min(1, Math.max(0, kCorte + Math.sign(obj - kCorte) * dtR * 1.15)); cambia = true; }
    const kk = Math.min(1, Math.max(0, kCorte)), alto = suave(kk) * 26;
    ['sup', 'techo', 'alero', 'ting', 'ofiT'].forEach(n => { G[n].position.y = alto; G[n].visible = kk < 1; });
    G.ofi.visible = verOfi; if (!verOfi) G.ofiT.visible = G.ofiT.visible && corte && kk < 1 && kk > 0;
    if (animar && (G.flujo.visible || G.circ.visible)) { cintas.forEach(c => c.offset.y -= dt * 1.1); cambia = true; }
    if (ctrl.update()) cambia = true;
    if (!cambia) return;
    rend.render(escena, camara); rotulos();
  }
  function rotulos() {
    const w = cont.clientWidth, h = cont.clientHeight, v = v3.a || (v3.a = new T3.Vector3()), usados = [];
    const ext = dentro ? ['cam1', 'cam2', 'bal', 'carga', 'playon', 'calle', 'porton'] : ['ofi', 'playon', 'calle', 'porton', 'lavado', 'muelles'];
    const lista = etiquetas.slice().sort((a, b) => selIds.has(b.id) - selIds.has(a.id));
    lista.forEach(e => {
      const sel = selIds.has(e.id);
      let on = verLbl && (sel || (corte ? (e.id !== 'ofi' || verOfi) : ext.includes(e.id)));
      if (on) {
        v.copy(e.v); if (!corte && e.id === 'muelles') v.set(47 - OX, 5.3, 1.6 - OZ);
        if (!sel && camara.position.distanceTo(v) > (dentro ? 70 : 165)) on = false;
        v.project(camara); on = on && v.z < 1 && Math.abs(v.x) < 1.02 && v.y < .9 && v.y > -.8;
      }
      if (!on) { e.el.style.display = 'none'; return; }
      e.el.style.display = '';
      if (!e.w) { e.w = e.el.offsetWidth; e.h = e.el.offsetHeight; }
      const x = (v.x + 1) / 2 * w; let y = (1 - v.y) / 2 * h - 12;
      const choca = () => usados.find(u => Math.abs(u.x - x) < (u.w + e.w) / 2 + 6 && Math.abs(u.y - y) < e.h + 4);
      for (let k = 0; k < 3; k++) { const c = choca(); if (!c) break; y = c.y - e.h - 6; }
      if (!sel && choca()) { e.el.style.display = 'none'; return; }
      usados.push({ x, y, w: e.w });
      e.el.style.transform = `translate(${(x - e.w / 2).toFixed(1)}px,${(y - e.h).toFixed(1)}px)`;
    });
  }
""" + m[j:]
m = rep(m, """  function pintar(id) {
    zonasPick.forEach(o => { o.material.opacity = o.userData.id === id ? .38 : 0; });
    etiquetas.forEach(e => e.el.classList.toggle('sel', e.id === id));
  }""", """  function pintar() {
    zonasPick.forEach(o => { o.material.opacity = selIds.has(o.userData.id) ? .38 : 0; });
    etiquetas.forEach(e => e.el.classList.toggle('sel', selIds.has(e.id)));
    sucio = 2;
  }
  function captura() {
    if (!listo) return Promise.resolve(null);
    rend.render(escena, camara); rotulos();
    const src = rend.domElement, c = document.createElement('canvas'); c.width = src.width; c.height = src.height;
    const g = c.getContext('2d'); g.drawImage(src, 0, 0);
    const k = src.width / cont.clientWidth;
    etiquetas.forEach(e => {
      if (e.el.style.display === 'none') return;
      const mm = /translate\\(([-\\d.]+)px,([-\\d.]+)px\\)/.exec(e.el.style.transform); if (!mm) return;
      const x = +mm[1] * k, y = +mm[2] * k, sel = e.el.classList.contains('sel');
      g.font = `600 ${12.5 * k}px "Source Sans 3", sans-serif`;
      const w = g.measureText(e.el.textContent).width + 27 * k, hh = 21 * k;
      g.fillStyle = sel ? BRAND.rojo : 'rgba(255,255,255,.93)'; g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, hh, hh / 2); else g.rect(x, y, w, hh); g.fill();
      g.fillStyle = sel ? '#ffffff' : (e.el.style.getPropertyValue('--c') || '#888'); g.beginPath(); g.arc(x + 12 * k, y + hh / 2, 4 * k, 0, 7); g.fill();
      g.fillStyle = sel ? '#ffffff' : '#1b1b1a'; g.textBaseline = 'middle'; g.fillText(e.el.textContent, x + 21 * k, y + hh / 2 + .5 * k);
    });
    return new Promise(ok => {
      const fin = () => c.toBlob(ok, 'image/png');
      const im = new Image();
      im.onload = () => { const hh = 40 * k, ww = hh * LOGO.h.b[2] / LOGO.h.b[3], p = 12 * k; g.fillStyle = 'rgba(255,255,255,.95)'; g.fillRect(p, c.height - hh - 3 * p, ww + 2 * p, hh + 2 * p); g.drawImage(im, 2 * p, c.height - hh - 2 * p, ww, hh); g.fillStyle = BRAND.rojo; g.fillRect(p, c.height - p - 4 * k, ww + 2 * p, 4 * k); fin(); };
      im.onerror = fin; im.src = logoURI('h', BRAND.rojo, BRAND.negro, BRAND.rojoOsc);
    });
  }""")
m = rep(m, """      if (!listo && !pend) {
        if (!window.THREE || !THREE.OrbitControls || !THREE.SVGLoader) { aviso.textContent = 'No se pudo cargar Three.js. Revisá la conexión y recargá la página.'; return; }
        pend = true;
        try { construir(); aviso.hidden = true; }""", """      if (!listo && !pend) {
        if (!window.THREE || !THREE.OrbitControls || !THREE.SVGLoader) { aviso.textContent = 'No se pudo iniciar el motor 3D. El plano 2D sigue disponible.'; return; }
        pend = true;
        try { construir(); aviso.hidden = true; pintar(); enfocar(focoT); }""")
m = rep(m, "    catch (err) { console.error(err); aviso.hidden = false; aviso.textContent = 'Este navegador no pudo iniciar la vista 3D (WebGL). Probá con Chrome o Edge actualizados.'; return; }",
           "    catch (err) { console.error(err); aviso.hidden = false; aviso.textContent = 'Este navegador no pudo iniciar la vista 3D (WebGL). El plano 2D sigue disponible. Probá con Chrome, Edge o Firefox actualizados.'; return; }")
m = rep(m, "      if (listo && !activo) { activo = true; medir(); ult = performance.now(); rafId = requestAnimationFrame(cuadro); }",
           "      if (listo && !activo) { activo = true; sucio = 2; medir(); ult = performance.now(); rafId = requestAnimationFrame(cuadro); }")
m = rep(m, """    marcar(id) { if (listo) pintar(id); },""", """    marcar(ids) { selIds = new Set((ids || []).filter(Boolean)); if (listo) pintar(); },
    foco(t) { focoT = t || null; if (!listo) return; if (t === 'circ') verCirc = true; else if (t) verFlujo = true; sinc(); enfocar(focoT); },
    vista(k) { if (listo && k) irVista(k); },
    anim(on) { animar = !!on; sucio = 2; },
    captura,""")

# ---------------- CSS del plano ----------------
pc = plano_css
pc = rep(pc, ".pisoPA{fill:var(--hoja)}", ".pisoPA{fill:var(--hoja);fill-opacity:.84}")
pc = rep(pc, ".zona.sel .zf{fill-opacity:.42;stroke:var(--c);stroke-width:4}", ".zona.sel .zf{fill-opacity:.34;stroke:var(--sel);stroke-width:5}")
pc = rep(pc, "#svg.conPA #capa-pb,#svg.conPA #capa-flujo{opacity:.3}", "#svg.conPA #capa-pb,#svg.conPA #capa-flujo{opacity:.42}")
pc = rep(pc, ".cota{stroke:var(--tinta2);stroke-width:1}", ".cota{stroke:var(--tinta2);stroke-width:.8}")
pc += """
#svg.haySel .zona:not(.sel) .zf{fill-opacity:.05}
#svg.pausa .flujo{animation-play-state:paused}
#svg[data-foco] #capa-flujo .flujo:not(.foco),#svg[data-foco] #capa-flujo .paso:not(.foco){opacity:.12}
#svg[data-foco="circ"] #capa-flujo{opacity:.12}
#svg[data-foco]:not([data-foco="circ"]) #capa-circ{opacity:.22}
.escurre{fill:color-mix(in srgb,var(--z-lav) 18%,var(--piso));stroke:var(--muro);stroke-width:1.1}
.etapaC{fill:var(--f4)}
.etapaN{font:700 11.5px var(--texto);fill:#ffffff;text-anchor:middle;dominant-baseline:central;pointer-events:none}
@media (prefers-reduced-motion:reduce){.flujo{animation:none!important}.capa,.zf{transition:none}}"""

# ---------------- fuentes incorporadas ----------------
def b64(p): return base64.b64encode(open(p, 'rb').read()).decode()
F = os.path.join(NPM, '@fontsource')
fuentes = ''
for w in (400, 600, 700):
    fuentes += "@font-face{font-family:'Source Sans 3';font-style:normal;font-weight:%d;font-display:swap;src:url(data:font/woff2;base64,%s) format('woff2')}" % (w, b64(f'{F}/source-sans-3/files/source-sans-3-latin-{w}-normal.woff2'))
fuentes += "@font-face{font-family:'DM Serif Display';font-style:normal;font-weight:400;font-display:swap;src:url(data:font/woff2;base64,%s) format('woff2')}" % b64(f'{F}/dm-serif-display/files/dm-serif-display-latin-400-normal.woff2')

cab = open(os.path.join(H, 'cabeza.html'), encoding='utf-8').read()
cab = cab.replace('/*@FUENTES*/', fuentes).replace('/*@PLANO_CSS*/', pc)
cuerpo = open(os.path.join(H, 'cuerpo.html'), encoding='utf-8').read()
app = open(os.path.join(H, 'app.js'), encoding='utf-8').read()
T = os.path.join(NPM, 'three')
three = open(f'{T}/build/three.min.js', encoding='utf-8').read()
orbit = open(f'{T}/examples/js/controls/OrbitControls.js', encoding='utf-8').read()
svgl = open(f'{T}/examples/js/loaders/SVGLoader.js', encoding='utf-8').read()
for nombre, js in (('three', three), ('orbit', orbit), ('svgl', svgl)):
    if '</script' in js: sys.exit('contiene </script: ' + nombre)

brand = "const BRAND = { rojo: '#af1e24', rojoOsc: '#9f1c1b', negro: '#090a09' }; /* valores presentes en los SVG del logo; validar con el manual */"
html = (cab + '\n' + cuerpo +
        '\n<script>/* three.js r147, MIT */\n' + three + '\n</script>\n<script>\n' + orbit + '\n</script>\n<script>\n' + svgl + '\n</script>\n' +
        "<script>\n'use strict';\n" + logo + '\n' + brand + '\n\n' + datos + '\n\n' + plano + '\n\n' + m + '\n\n' + app + '\n</script>\n')
open(OUT, 'w', encoding='utf-8').write(html)
print('ok', len(html) // 1024, 'KB')
