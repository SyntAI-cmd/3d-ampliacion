import base64, sys, os
H = os.path.dirname(os.path.abspath(__file__)); SP = os.path.join(H, '..')
NPM = os.path.join(SP, 'npm3', 'node_modules')
REPO = '/home/user/3d-ampliacion'
src = open(os.path.join(SP, 'src.html'), encoding='utf-8').read()
def rep(a, b, n=1):
    global js
    c = js.count(a)
    if c != n: sys.exit(f'Reemplazo fallido ({c}): {a[:100]!r}')
    js = js.replace(a, b)
i = src.index('<script>'); js = src[i + len('<script>'):src.rindex('</script>')]
# diseño de arranque: la versión ordenada de tu diseño grande
a = js.index('const DISENO_V2 = '); b = js.index('\n', a)
v4 = open(f'{REPO}/datos/ampliacion-de-planta-v5.json', encoding='utf-8').read().replace('<', '\\u003c')
js = js[:a] + 'const DISENO_V2 = ' + v4 + ';' + js[b:]
rep("/*LOGO*/", "/*LOGO*/\nconst BRAND = { rojo: '#af1e24', rojoOsc: '#9f1c1b', negro: '#090a09' }; /* valores presentes en los SVG del logo; validar con el manual */")
rep("  nivel: 'todo', grilla: true, iman: true,", "  nivel: 'todo', grilla: true, iman: true, capas: { flujo: true, equipo: true, veh: true, cotas: true, rot: true }, foco: new Set(), insp: 'editar',")
rep("const visible = o => S.nivel === 'todo' || S.nivel === 'PA' || o.nivel === S.nivel;", "const visible = o => (S.nivel === 'todo' || S.nivel === 'PA' || o.nivel === S.nivel) && capaOn(o);")
rep("  const op = tenue(o) ?", "  if (S.nivel === 'todo' && o.nivel === 'PA' && SALAS.has(o.tipo)) return `<g data-id=\"${o.id}\" transform=\"translate(${f3(o.x)} ${f3(o.y)}) rotate(${f3(o.rot)})\" style=\"pointer-events:none\">${D.RC(o.w, o.h, 'fill:url(#hPA);stroke:var(--z-ofi);stroke-width:2;stroke-dasharray:10 5')}${D.RC(o.w, o.h, 'fill:none;stroke:transparent;stroke-width:12px;pointer-events:stroke')}</g>`;\n  const op = tenue(o) ?")
rep("const halo = 'paint-order:stroke;", "let ETQ = [];\nconst halo = 'paint-order:stroke;")
rep("  const libre = (cx, cy) => !obst.some(", "  const libre = (cx, cy) => !obst.concat(ETQ).some(")
rep("  const hall = cand.find(([cx, cy]) => libre(cx, cy)); if (hall) [px, py] = hall;", "  const hall = cand.find(([cx, cy]) => libre(cx, cy)); if (hall) [px, py] = hall;\n  ETQ.push([px - lw / 2, py - lh / 2, px + lw / 2, py + lh / 2]);")
rep("  if (!ver || tenue(o)) return '';\n  const txt = textoEtiqueta(o);", """  if (!ver || tenue(o)) return '';
  if (!S.capas.rot && o.tipo !== 'texto') return '';
  const txt = textoEtiqueta(o);
  if (S.nivel === 'todo' && o.nivel === 'PA' && SALAS.has(o.tipo)) { const b = cajaO(o), fs = clamp(Math.min(o.w, o.h) * .08, .45, .75), tx = 'PLANTA ALTA · ' + txt.toUpperCase(); ETQ.push([b[0] + .2, b[1] + .2, b[0] + .7 + tx.length * fs * .6, b[1] + .6 + fs * 1.4]); return `<text x="${f3(b[0] + .5)}" y="${f3(b[1] + .45 + fs * .55)}" dominant-baseline="central" style="font:italic 700 ${f3(fs)}px 'Source Sans 3',sans-serif;letter-spacing:.04em;fill:var(--z-ofi);${halo}">${esc(tx)}</text>`; }""")
rep("""    <pattern id="hPasto\"""", """    <pattern id="hPA" width="1.4" height="1.4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="1.4" style="stroke:var(--z-ofi);stroke-width:1;opacity:.45"/></pattern>
    <pattern id="hPasto\"""")
rep("""  const lista = ordenados().filter(visible);
  return defs() + `<rect x="-5000" y="-5000" width="10000" height="10000" style="fill:var(--fuera)"/>` + terreno(exportar) +
    `<g>${lista.map(dibujarObjeto).join('')}</g><g style="pointer-events:none">${lista.map(etiqueta).join('')}</g>`;""",
"""  const lista = ordenados().filter(visible); ETQ = [];
  const etq = lista.filter(o => o.nivel === 'PA').concat(lista.filter(o => o.nivel !== 'PA')).map(etiqueta).join('');
  return defs() + `<rect x="-5000" y="-5000" width="10000" height="10000" style="fill:var(--fuera)"/>` + terreno(exportar) +
    `<g>${lista.map(dibujarObjeto).join('')}</g><g style="pointer-events:none">${etq}</g>`;""")
rep("""  const ids = [...S.sel]; if (!ids.length) return '';
  const k = pxm(); let s = '';""", """  let s0 = ''; S.foco.forEach(id => { const o = buscarObj(id); if (o) s0 += `<g transform="translate(${f3(o.x)} ${f3(o.y)}) rotate(${f3(o.rot)})"><rect x="${f3(-o.w / 2)}" y="${f3(-o.h / 2)}" width="${f3(o.w)}" height="${f3(o.h)}" style="fill:var(--sel);fill-opacity:.12;stroke:var(--sel);stroke-width:3.5;pointer-events:none"/></g>`; });
  const ids = [...S.sel]; if (!ids.length) return s0;
  const k = pxm(); let s = s0;""")
rep("    if (ids.length === 1 && !o.fijo) {", "    if (ids.length === 1 && !o.fijo && !presenta()) {")
rep("    const id = oEl.dataset.id, ob = buscarObj(id);\n", "    const id = oEl.dataset.id, ob = buscarObj(id);\n    if (presenta()) { G.modo = 'pan'; G.selId = id; svg.classList.add('pan'); return; }\n")
rep("function inspector() {\n  const l = seleccion();", "function inspector() {\n  if (R.activo) { if (!S.sel.size) return; salirRecorrido(); return; }\n  const l = seleccion();")
rep("""  const sup = o.w * o.h;
  insp.innerHTML = `""", """  const sup = o.w * o.h;
  if (presenta() || S.insp === 'ficha') { insp.innerHTML = pestanas('ficha') + fichaHTML(o); return; }
  insp.innerHTML = pestanas('editar') + `""")
rep("""  insp.innerHTML = `
    <h2>${esc(S.nombre)}</h2>
    <p class="tag">${S.objs.length} elementos en el plano</p>""", """  insp.innerHTML = resumenSectores() + `<div class="solo-edicion">
    <h3>Predio y elementos</h3>
    <p class="tag">${S.objs.length} elementos en el plano</p>""")
rep("""      <dt>Navegar</dt><dd>Arrastrá el fondo, rueda o pellizco para zoom.</dd>
    </dl>`;""", """      <dt>Navegar</dt><dd>Arrastrá el fondo, rueda o pellizco para zoom.</dd>
    </dl></div>`;""")
rep("  if ($('#vista-plano').hidden && !(e.key === 'Delete' || e.key === 'Escape')) return;", "  if ($('#vista-plano').hidden && !(e.key === 'Delete' || e.key === 'Escape')) return;\n  if (presenta() && !['Escape', '+', '-', '='].includes(e.key)) return;")
rep("$('#t-grilla').onclick = e => { S.grilla = !S.grilla; e.currentTarget.setAttribute('aria-pressed', S.grilla); dibujar(); };\n", "")
rep("$('#t-iman').onclick = e => { S.iman = !S.iman; e.currentTarget.setAttribute('aria-pressed', S.iman); aviso(S.iman ? 'Imán activado: 0,5 m y 15°' : 'Imán desactivado'); };\n", "")
rep("  if (v !== '2d') Vista3D.mostrar();", "  if (v !== '2d') Vista3D.mostrar(); else Vista3D.ocultar();")
rep("<small>Tu diseño con faena, cámaras, balanzas, carga, lavado, playón y Calle Nueva, alineado en grilla.</small>", "<small>Tu diseño grande, ordenado en grilla: faena, salones, cámaras, balanzas, carga, lavado, calles y estacionamiento.</small>")
rep("planta-borrador-v2", "planta-borrador-v4", 3)
rep("`fill:${c}`);\n    },\n    texto:", "`fill:${c}`) + `<line x1=\"${f3(-w / 2 + .2)}\" y1=\"0\" x2=\"${f3(w / 2 - hd)}\" y2=\"0\" class=\"anim\" style=\"stroke:#ffffff;stroke-width:2;stroke-dasharray:5 17;opacity:.85\"/>`;\n    },\n    texto:")
rep("$('#logo').innerHTML = logoSVG('h', '#d3262b', '#ffffff', '#e23a3f');", "$('#logo').innerHTML = logoSVG('h', BRAND.rojo, BRAND.negro, BRAND.rojoOsc);\nleyenda(); ponerAnim(animando);")
rep("  if (!ok) cargarDatos(JSON.parse(JSON.stringify(DISENO_V2)), 'ampliacion-v2');\n  $('#estado').textContent = ok ? 'Borrador recuperado' : 'Ampliación ordenada';", "  if (!ok) cargarDatos(JSON.parse(JSON.stringify(DISENO_V2)), 'ampliacion-v5');\n  $('#estado').textContent = ok ? 'Borrador recuperado' : 'Versión ordenada';")
rep("  subestacion: { n: 'Subestación'", "  arco:        { n: 'Arco sanitario', cat: 'exterior', w: 5, h: 1.2, alto: 4.5, c: '--f4', capa: 2, d3: 'arco', et: 1 },\n  pileta:      { n: 'Pileta de efluentes', cat: 'exterior', w: 8, h: 4, alto: 1.2, c: '--f4', capa: 2, d3: 'pileta' },\n  subestacion: { n: 'Subestación'")
rep("    subestacion: (w, h) =>", "    arco: (w, h, c) => RC(w, h * 2.5, `fill:${c};fill-opacity:.15`) + R(-w / 2 - .15, -.15, .3, .3, 'fill:var(--muro)') + R(w / 2 - .15, -.15, .3, .3, 'fill:var(--muro)') + Ln(-w / 2, 0, w / 2, 0, `stroke:${c};stroke-width:2;stroke-dasharray:4 3`),\n    pileta: (w, h, c) => RC(w, h, `fill:var(--hormigon);stroke:var(--muro);stroke-width:1.4`) + RC(Math.max(w - .5, 0), Math.max(h - .5, 0), `fill:${c};fill-opacity:.35;stroke:${c};stroke-width:1`),\n    subestacion: (w, h) =>")
# motor 3D nuevo y módulos
a = js.index('/* ============================================================\n   VISTA 3D'); b = js.index('/* ============================================================\n   Arranque')
js = js[:a] + open(os.path.join(H, 'v3d.js'), encoding='utf-8').read() + '\n' + open(os.path.join(H, 'extra.js'), encoding='utf-8').read() + '\n' + js[b:]
js = js.replace('/*LOGO*/', open(os.path.join(SP, 'logo.js'), encoding='utf-8').read())
# recursos incorporados
def b64(p): return base64.b64encode(open(p, 'rb').read()).decode()
F = os.path.join(NPM, '@fontsource'); fu = ''
for w in (400, 600, 700): fu += "@font-face{font-family:'Source Sans 3';font-style:normal;font-weight:%d;font-display:swap;src:url(data:font/woff2;base64,%s) format('woff2')}" % (w, b64(f'{F}/source-sans-3/files/source-sans-3-latin-{w}-normal.woff2'))
fu += "@font-face{font-family:'DM Serif Display';font-style:normal;font-weight:400;font-display:swap;src:url(data:font/woff2;base64,%s) format('woff2')}" % b64(f'{F}/dm-serif-display/files/dm-serif-display-latin-400-normal.woff2')
cab = open(os.path.join(H, 'cabeza.html'), encoding='utf-8').read().replace('/*@FUENTES*/', fu)
T = os.path.join(NPM, 'three')
ven = ''.join('<script>\n' + open(p, encoding='utf-8').read() + '\n</script>\n' for p in (f'{T}/build/three.min.js', f'{T}/examples/js/controls/OrbitControls.js', f'{T}/examples/js/loaders/SVGLoader.js'))
html = cab + '\n' + ven + '<script>' + js + '</script>\n'
open(f'{REPO}/disenador-planta.html', 'w', encoding='utf-8').write(html)
head = '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><style>:root{color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0;padding:0}img{max-width:100%}[hidden]{display:none!important}</style></head><body>\n'
open(f'{REPO}/index.html', 'w', encoding='utf-8').write(head + html + '</body></html>\n')
open(os.path.join(SP, 'chk3.js'), 'w', encoding='utf-8').write(js)
print('ok', len(html) // 1024, 'KB')
