/* ============================================================
   CAPAS, FICHAS, RECORRIDO, PRESENTACIÓN Y LÁMINA
   ============================================================ */
function capaOn(o) {
  const t = TIPOS[o.tipo]; if (!t) return false;
  if (o.tipo === 'flecha') return S.capas.flujo;
  if (o.tipo === 'cota') return S.capas.cotas;
  if (t.cat === 'vehiculos' || t.cat === 'personas') return S.capas.veh;
  if ((t.cat === 'faena' || t.cat === 'logistica') && t.capa === 2) return S.capas.equipo;
  return true;
}
const presenta = () => document.body.classList.contains('presenta');
const esSala = o => SALAS.has(o.tipo);
const area = o => o.w * o.h;
const nm = o => o.nombre || TIPOS[o.tipo].n;
const num = n => n.toLocaleString('es-AR', { maximumFractionDigits: 1 });

/* ---------- conocimiento por sector (por nombre) y por tipo ---------- */
const SABER = [
  [/jaula|aves|descarga/i, { f: 'Recepción de aves vivas en jaulas, al resguardo del sol y la lluvia, antes del colgado.', c: ['Piso de hormigón con pendiente hacia rejillas y lavado diario.', 'Ventilación natural cruzada y nebulizadores para épocas de calor.'], r: ['Descargar jaulas por orden de llegada, sin apilar más de lo que permita el ventilado.', 'Mantener separado el camino de las jaulas vacías hacia su lavado.'], p: ['Tiempo de espera máximo de las aves a definir con bienestar animal.', 'Capacidad de jaulas por turno sin calcular.'] }],
  [/zona sucia/i, { f: 'Faena, zona sucia: aturdido, desangrado, escaldado y desplume.', c: ['Panel sanitario lavable, zócalo curvo y piso antideslizante con pendiente a canaletas.', 'Extracción de vapores sobre el escaldador.'], r: ['Personal y utensilios propios: no se cruzan con la zona limpia.', 'La noria transporta las aves sin que toquen el piso.'], p: ['Capacidad de la línea (aves por hora) sin definir.', 'Consumo de agua y vapor del escaldador sin calcular.'] }],
  [/zona limpia/i, { f: 'Faena, zona limpia: eviscerado y enfriado por inmersión en chillers.', c: ['Separación física con la zona sucia; paso solo de la noria.', 'Lavamanos a pedal y esterilizadores en los puestos.'], r: ['Temperatura de salida del chiller a controlar y registrar.', 'Los subproductos salen por un circuito propio.'], p: ['Dimensión de los chillers según capacidad de faena.', 'Tratamiento de agua de los chillers a definir.'] }],
  [/trozado|envasado/i, { f: 'Trozado y envasado del producto enfriado antes de pasar a cámara.', c: ['Ambiente climatizado a 10–12 °C.', 'Mesas de acero inoxidable y piso lavable.'], r: ['Rotular cada lote antes de enviarlo a cámara.'], p: ['Temperatura de trabajo a confirmar con la habilitación sanitaria.'] }],
  [/balanza/i, { f: 'Pesaje, armado de pedidos y acopio de cajones limpios, entre las cámaras y la expedición.', c: ['Fosas de balanza a nivel de piso.', 'Iluminación de 500 lux sobre las mesas de armado.'], r: ['Cada cámara alimenta una balanza, sin cruces.', 'Pasillos de 3 m para que se crucen dos zorras.'], p: ['Ubicación de las fosas a validar con el proveedor.'] }],
  [/carga|expedici/i, { f: 'Expedición: pulmón de pedidos pesados frente a cada boca de carga.', c: ['Niveladoras y abrigos en cada portón.', 'Piso con endurecedor para zorras y autoelevadores.'], r: ['Un rectángulo pintado por boca para no mezclar repartos.', 'Portón cerrado hasta que el camión apoye en los topes.'], p: ['Nivel de muelle a confirmar con la altura de caja de la flota.'] }],
  [/lavado/i, { f: 'Lavado en un solo sentido: sucios, lavado, escurrido y acopio de limpios.', c: ['Piso con pendiente del 2 % y cámara desgrasadora.', 'Túnel de lavado con agua caliente y enjuague.'], r: ['Sucio y limpio no se cruzan.', 'Pilas de cajones sobre pallet plástico.'], p: ['Caudal y temperatura de agua sin definir.', 'Tratamiento de efluentes a definir.'] }],
  [/máquinas|caldera/i, { f: 'Servicios: caldera, compresores y tableros, con acceso para mantenimiento.', c: ['Ventilación permanente y piso con contención de derrames.'], r: ['Acceso solo para personal de mantenimiento.'], p: ['Potencia y ubicación de equipos sin calcular.'] }],
  [/oficina/i, { f: 'Puestos administrativos y de control.', c: ['Cerramiento vidriado con vista a la operación.', 'Estructura metálica propia en planta alta.'], r: ['Ubicar el control logístico con vista al playón y a las bocas.'], p: ['Estructura y salida de emergencia a definir.'] }],
  [/vestuario/i, { f: 'Vestuarios y sanitarios del personal, con filtro sanitario antes de la planta.', c: ['Revestimientos lavables y ventilación.'], r: ['Circuito: calle, vestuario, lavamanos, planta.'], p: ['Cantidad de artefactos según dotación.'] }],
  [/uso a definir|salón/i, { f: 'Sector cubierto de uso a definir.', c: ['Panel sanitario o mampostería según destino.'], r: ['Definir su uso antes de avanzar con instalaciones.'], p: ['Uso, dotación e instalaciones sin definir.'] }]
];
const POR_TIPO = {
  camara: { f: 'Conservación de producto refrigerado con circuito de frío propio.', c: ['Panel PIR de 100 mm, zócalo sanitario y piso con barrera de vapor.', 'Puerta isotérmica con cortina de lamas.'], r: ['Rotación FEFO y registro de temperatura con alarma.'], p: ['Consigna de 0 a 2 °C a confirmar.', 'Potencia frigorífica sin calcular.'] },
  tinglado: { f: 'Superficie cubierta y abierta con estructura metálica.', c: ['Columnas y cabriadas metálicas, cubierta de chapa.'], r: ['Mantener libre la circulación bajo la cubierta.'], p: ['Estructura sin cálculo.'] },
  calle: { f: 'Circulación vehicular.', c: ['Base estabilizada y carpeta para tránsito pesado.'], r: ['Velocidad máxima de 10 km/h dentro del predio.'], p: ['Radio de giro sin verificar con la flota real.'] },
  playon: { f: 'Maniobra y estacionamiento de camiones de culata.', c: ['Hormigón H30 con juntas cada 4 m.'], r: ['Peatones solo por sendas marcadas.'], p: ['Maniobra no simulada.'] },
  estacionamiento: { f: 'Estacionamiento de vehículos livianos.', c: ['Demarcación cada 2,50 m.'], r: [], p: ['Cantidad de cocheras según dotación.'] },
  muro: { f: 'Cerramiento perimetral.', c: [], r: [], p: [] }, alameda: { f: 'Cortina de álamos: protege del viento y define el borde del predio.', c: [], r: [], p: [] }
};
function saber(o) {
  const n = nm(o);
  for (const [re, s] of SABER) if (re.test(n) && (esSala(o) || o.tipo === 'tinglado')) return s;
  return POR_TIPO[o.tipo] || { f: TIPOS[o.tipo].n + '.', c: [], r: [], p: [] };
}
const cajaO = q => { const r2 = rad(q.rot), c2 = Math.abs(Math.cos(r2)), s2 = Math.abs(Math.sin(r2)), ww = (q.w * c2 + q.h * s2) / 2, hh = (q.w * s2 + q.h * c2) / 2; return [q.x - ww, q.y - hh, q.x + ww, q.y + hh]; };
function vecinos(o) {
  const a = cajaO(o), sal = [], tol = .6;
  S.objs.forEach(q => {
    if (q === o || !(esSala(q) || q.tipo === 'tinglado' || q.tipo === 'playon' || q.tipo === 'calle')) return;
    const b = cajaO(q);
    const ox = Math.min(a[2], b[2]) - Math.max(a[0], b[0]), oy = Math.min(a[3], b[3]) - Math.max(a[1], b[1]);
    if (ox < -tol || oy < -tol) return;
    if (q.nivel !== o.nivel && ox > 1 && oy > 1) { sal.push([q, q.nivel === 'PA' ? 'Encima, en planta alta' : 'Debajo, en planta baja']); return; }
    if (q.nivel !== o.nivel) return;
    if (ox > 1 && oy > 1) { sal.push([q, 'Superpuesto']); return; }
    const L = Math.max(ox, oy); if (L < 1) return;
    sal.push([q, 'Lindero · ' + num(Math.round(L * 10) / 10) + ' m de frente común']);
  });
  return sal.slice(0, 8);
}
function fichaHTML(o) {
  const t = TIPOS[o.tipo], s = saber(o), c = colorCSS(o.c || t.c), v = vecinos(o);
  const pl = o.nivel === 'PA' ? 'Planta alta' : t.capa === 0 || t.cat === 'exterior' ? 'Exterior' : 'Planta baja';
  return `<p class="tag" style="--c:${c}"><i></i>${esc(t.n)} · ${pl}</p><h2>${esc(nm(o))}</h2>
    <p class="funcion">${esc(s.f)}</p>
    <dl class="datos"><dt>Medidas propuestas</dt><dd>${nf(o.w)} × ${nf(o.h)} m</dd><dt>Superficie</dt><dd>${num(Math.round(area(o) * 10) / 10)} m²</dd>${t.d3 !== 'nada' && t.capa >= 1 ? `<dt>Altura</dt><dd>${nf(o.alto ?? t.alto)} m</dd>` : ''}</dl>
    ${o.notas ? `<p class="nota" style="margin-top:10px">${esc(o.notas)}</p>` : ''}
    ${v.length ? `<h3>Sectores vecinos</h3><div class="vecinos">${v.map(([q, r]) => `<button data-ir="${q.id}" style="--c:${colorCSS(q.c || TIPOS[q.tipo].c)}"><i></i><b>${esc(nm(q))}</b><small>${esc(r)}</small></button>`).join('')}</div>` : ''}
    ${s.c.length ? `<h3>Criterios constructivos</h3><ul class="vinetas" style="--c:${c}">${s.c.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
    ${s.r.length ? `<h3>Recomendaciones operativas</h3><ul class="vinetas" style="--c:${c}">${s.r.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
    <h3>Supuestos a validar</h3><ul class="pend">${['Medidas estimadas, sin relevamiento.'].concat(s.p).map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
}
function pestanas(act) {
  if (presenta()) return '';
  return `<div class="pest" role="tablist"><button role="tab" data-pest="ficha" aria-selected="${act === 'ficha'}">Ficha</button><button role="tab" data-pest="editar" aria-selected="${act === 'editar'}">Editar</button></div>`;
}
function resumenSectores() {
  const salas = S.objs.filter(o => esSala(o) || o.tipo === 'tinglado');
  const cub = S.objs.filter(o => esSala(o) && o.nivel !== 'PA').reduce((a, o) => a + area(o), 0);
  const grupo = (tit, l) => l.length ? `<p class="nota" style="margin:14px 0 2px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;font-size:11.5px">${tit}</p><ul class="lista" style="max-height:none">${l.sort((a, b) => area(b) - area(a)).map(o => `<li><button data-ir="${o.id}" style="--c:${colorCSS(o.c || TIPOS[o.tipo].c)}"><i></i><span>${esc(nm(o))}</span><small>${num(Math.round(area(o)))} m²</small></button></li>`).join('')}</ul>` : '';
  return `<h2>${esc(S.nombre)}</h2>
    <p class="nota" style="margin-top:6px">Elegí un sector en el plano, el modelo o la lista para ver su ficha.</p>
    <div class="resumenD"><div><b>${num(Math.round(cub))}</b><span>m² cubiertos PB</span></div><div><b>${S.objs.filter(o => o.tipo === 'camara').length}</b><span>cámaras</span></div><div><b>${S.objs.filter(o => o.tipo === 'balanza').length}</b><span>balanzas</span></div></div>
    ${grupo('Planta baja', salas.filter(o => o.nivel !== 'PA' && o.tipo !== 'tinglado'))}
    ${grupo('Planta alta', salas.filter(o => o.nivel === 'PA'))}
    ${grupo('Tinglados y aleros', salas.filter(o => o.tipo === 'tinglado'))}
    <p class="nota" style="margin-top:14px">Medidas estimadas. Fuentes y pendientes en <button class="enlace" data-bases>Bases del proyecto</button>.</p>`;
}

/* ---------- recorrido del proceso ---------- */
const ETAPAS = [
  { t: 'Recepción de aves', c: '--z-bal', m: o => /jaula|aves/i.test(nm(o)) && (esSala(o) || o.tipo === 'tinglado'), v: 'iso', txt: 'Las jaulas llegan por la calle oeste y se descargan bajo el alero. Las aves pasan al colgado por el ingreso propio de la zona sucia.' },
  { t: 'Faena · zona sucia', c: '--f2', m: o => /zona sucia/i.test(nm(o)), v: 'interior', txt: 'Aturdido, desangrado, escaldado y desplume sobre la noria. Es la parte con plumas y agua caliente.' },
  { t: 'Faena · zona limpia', c: '--z-lav', m: o => /zona limpia/i.test(nm(o)), v: 'interior', txt: 'Eviscerado y enfriado en los chillers. La noria cruza la separación; el personal no.' },
  { t: 'Trozado y envasado', c: '--z-frio', m: o => /trozado/i.test(nm(o)) && esSala(o), v: 'interior', txt: 'El producto enfriado se troza y se envasa antes de pasar a las cámaras.' },
  { t: 'Cámaras frigoríficas', c: '--f1', m: o => o.tipo === 'camara', v: 'interior', txt: 'Conservación refrigerada. Cada cámara abre con su puerta propia hacia el área de balanzas.' },
  { t: 'Balanzas y preparación', c: '--f2', m: o => /balanza/i.test(nm(o)) && esSala(o), v: 'interior', txt: 'Pesaje y armado de pedidos en las dos estaciones, de camino a la expedición.' },
  { t: 'Expedición y camiones', c: '--f3', m: o => (/carga/i.test(nm(o)) && (esSala(o) || o.tipo === 'tinglado')) || o.tipo === 'camion', v: 'fachada', txt: 'Cada boca tiene su pulmón de pedidos. Los camiones refrigerados cargan de culata, en simultáneo.' },
  { t: 'Lavado de cajones y jaulas', c: '--f4', m: o => /lavado/i.test(nm(o)) && o.tipo === 'tinglado', v: 'interior', txt: 'Cajones y jaulas avanzan en un solo sentido: sucios, lavado, escurrido y limpios.' },
  { t: 'Circulación exterior', c: '--ce', m: o => ['calle', 'playon', 'estacionamiento', 'retorno'].includes(o.tipo), v: 'aerea', txt: 'Calles perimetrales, playón y estacionamiento. Los recorridos de camiones son esquemáticos: la maniobra no está simulada.' }
];
const R = { activo: false, i: 0, lista: [], play: false, timer: 0 };
const quietoUI = matchMedia('(prefers-reduced-motion: reduce)').matches;
function panelRecorrido() {
  const e = R.lista[R.i];
  insp.innerHTML = `<button class="btn" id="r-salir" style="margin-bottom:10px">← Salir del recorrido</button>
    <h2>Recorrido del proceso</h2>
    <p class="nota" style="margin-top:6px">De la recepción de aves a los camiones, con los circuitos de lavado y la circulación exterior.</p>
    <div class="etapas">${R.lista.map((x, i) => `<button data-etapa="${i}" style="--c:var(${x.c})" ${i === R.i ? 'aria-current="step"' : ''}><span class="n">${i + 1}</span><b>${x.t}</b></button>`).join('')}</div>
    <div class="etapaTxt" style="--c:var(${e.c})"><h4>${R.i + 1}. ${e.t}</h4><p>${e.txt}</p></div>
    <div class="controles"><button class="btn" id="r-ant" ${R.i ? '' : 'disabled'}>Anterior</button><button class="btn prim" id="r-sig">${R.i < R.lista.length - 1 ? 'Siguiente' : 'Terminar'}</button><button class="btn" id="r-play">${R.play ? 'Pausar' : 'Reproducir'}</button></div>
    <div class="progreso" aria-hidden="true"><i id="r-prog"></i></div>
    <p class="nota" style="margin-top:10px">${quietoUI ? 'Tu sistema pide reducir el movimiento: las etapas avanzan a mano y la cámara no vuela.' : 'Reproducir avanza una etapa cada 8 segundos.'}</p>`;
  $('#r-salir').onclick = () => salirRecorrido();
  $('#r-ant').onclick = () => irEtapa(R.i - 1);
  $('#r-sig').onclick = () => R.i < R.lista.length - 1 ? irEtapa(R.i + 1) : salirRecorrido();
  $('#r-play').onclick = () => { R.play = !R.play; programar(); panelRecorrido(); };
  insp.querySelectorAll('[data-etapa]').forEach(b => b.onclick = () => irEtapa(+b.dataset.etapa));
  const pg = $('#r-prog'); if (R.play && pg) { pg.style.transition = 'none'; pg.style.width = '0'; requestAnimationFrame(() => requestAnimationFrame(() => { pg.style.transition = 'width 8s linear'; pg.style.width = '100%'; })); }
}
function programar() { clearTimeout(R.timer); if (R.play && R.activo) R.timer = setTimeout(() => { if (R.i < R.lista.length - 1) irEtapa(R.i + 1); else { R.play = false; panelRecorrido(); } }, 8000); }
function irEtapa(i) {
  R.i = Math.max(0, Math.min(R.lista.length - 1, i));
  const e = R.lista[R.i], ids = S.objs.filter(e.m).map(o => o.id);
  S.sel.clear(); S.foco = new Set(ids);
  if (!$('#vista-plano').hidden) { const b = ids.map(id => cajaO(buscarObj(id))).reduce((a, q) => ({ x0: Math.min(a.x0, q[0]), y0: Math.min(a.y0, q[1]), x1: Math.max(a.x1, q[2]), y1: Math.max(a.y1, q[3]) }), { x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9 }); encuadrar(b); }
  dibujar(); Vista3D.marcar(ids); if (!$('#vista-3d').hidden) Vista3D.vista(e.v);
  panelRecorrido(); programar();
}
function iniciarRecorrido() {
  R.lista = ETAPAS.filter(e => S.objs.some(e.m));
  if (!R.lista.length) { aviso('Este diseño no tiene sectores reconocibles para el recorrido.'); return; }
  R.activo = true; R.play = false; $('#b-recorrido').setAttribute('aria-pressed', 'true'); mostrarPanel(true); irEtapa(0);
}
function salirRecorrido() { R.activo = false; R.play = false; clearTimeout(R.timer); S.foco = new Set(); $('#b-recorrido').setAttribute('aria-pressed', 'false'); Vista3D.marcar([]); todo(); }
$('#b-recorrido').onclick = () => R.activo ? salirRecorrido() : iniciarRecorrido();

/* ---------- leyenda ---------- */
function leyenda() {
  const NOM = { '--f1': 'Producto: frío y balanzas', '--f2': 'Proceso y armado de pedidos', '--f3': 'Expedición a camiones', '--f4': 'Cajones y jaulas: sucios a limpios' };
  const cols = [...new Set(S.objs.filter(o => o.tipo === 'flecha').map(o => o.c || '--f2'))];
  const fl = cols.map(c => `<li style="--c:${colorCSS(c)}"><i></i>${NOM[c] || S.objs.find(o => o.tipo === 'flecha' && (o.c || '--f2') === c).nombre}</li>`).join('');
  const html = (fl ? `<li class="t">Flujos</li>${fl}<li><small class="nota">Flechas esquemáticas.</small></li>` : '') +
    `<li class="t">Lectura</li><li style="--c:var(--sel)"><i class="sq"></i>Sector seleccionado</li><li style="--c:var(--z-ofi)"><i class="sq d" style="border-style:dashed"></i>Planta alta, en proyección</li><li style="--c:var(--tinta2)"><i class="sq d" style="border-style:dashed;background:none"></i>Tinglado o alero (cubierta abierta)</li><li style="--c:var(--muro)"><i></i>Muro</li>`;
  document.querySelectorAll('.ley').forEach(u => u.innerHTML = html);
}

/* ---------- menús emergentes ---------- */
const POPS = [['b-capas', 'pop-capas'], ['b-ayuda', 'pop-ayuda'], ['b-archivo', 'm-archivo']];
function cerrarPops(salvo) { POPS.forEach(([b, p]) => { if (p !== salvo) { $('#' + p).hidden = true; $('#' + b).setAttribute('aria-expanded', 'false'); } }); }
POPS.forEach(([b, p]) => $('#' + b).addEventListener('click', e => {
  e.stopPropagation(); const abrir = $('#' + p).hidden; cerrarPops(p); $('#' + p).hidden = !abrir; $('#' + b).setAttribute('aria-expanded', abrir);
  if (abrir && p === 'm-archivo') $('#m-archivo [role="menuitem"]').focus();
}));
document.addEventListener('click', e => { if (!e.target.closest('.pop,[role="menu"]')) cerrarPops(); });
$('#m-archivo').addEventListener('click', e => { if (e.target.closest('[role="menuitem"]')) cerrarPops(); });
$('#m-archivo').addEventListener('keydown', e => {
  const it = [...$('#m-archivo').querySelectorAll('[role="menuitem"]:not([hidden])')], i = it.indexOf(document.activeElement);
  if (e.key === 'ArrowDown') { e.preventDefault(); it[(i + 1) % it.length].focus(); }
  if (e.key === 'ArrowUp') { e.preventDefault(); it[(i - 1 + it.length) % it.length].focus(); }
});
[['k-flujo', 'flujo'], ['k-equipo', 'equipo'], ['k-veh', 'veh'], ['k-cotas', 'cotas'], ['k-rot', 'rot']].forEach(([id, k]) => $('#' + id).onchange = e => { S.capas[k] = e.target.checked; dibujar(); });
$('#t-grilla').onchange = e => { S.grilla = e.target.checked; dibujar(); };
$('#t-iman').onchange = e => { S.iman = e.target.checked; aviso(S.iman ? 'Imán activado: 0,5 m y 15°' : 'Imán desactivado'); };

/* ---------- panel, presentación y animación ---------- */
function mostrarPanel(on) { $('#app').classList.toggle('sin-panel', !on); $('#b-panel').setAttribute('aria-pressed', on); }
$('#b-panel').onclick = () => mostrarPanel($('#app').classList.contains('sin-panel'));
function presentar(on) {
  document.body.classList.toggle('presenta', on); $('#b-presentar').setAttribute('aria-pressed', on);
  const t = $('#b-presentar .txt'); if (t) t.textContent = on ? 'Salir' : 'Presentar';
  $('#b-presentar').setAttribute('aria-label', on ? 'Salir de presentación' : 'Presentación');
  cerrarPops(); if (on) { G.modo = null; aviso('Modo presentación. Esc para salir.'); }
  todo();
}
$('#b-presentar').onclick = () => presentar(!presenta());
let animando = !quietoUI;
function ponerAnim(on) {
  animando = on; svg.classList.toggle('pausa', !on); Vista3D.anim(on);
  const b = $('#b-anim'); b.setAttribute('aria-pressed', !on);
  const t = on ? 'Pausar animación' : 'Reanudar animación'; b.setAttribute('aria-label', t); b.title = t;
  b.querySelector('svg').innerHTML = on ? '<path d="M9 6v12M15 6v12"/>' : '<path d="M8 5l11 7-11 7z"/>';
}
$('#b-anim').onclick = () => ponerAnim(!animando);
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || dlg.open) return;
  if (POPS.some(([, p]) => !$('#' + p).hidden)) { cerrarPops(); e.stopImmediatePropagation(); return; }
  if (R.activo) { salirRecorrido(); e.stopImmediatePropagation(); return; }
  if (presenta()) { presentar(false); e.stopImmediatePropagation(); }
}, true);

/* ---------- bases del proyecto ---------- */
function abrirBases() {
  const filas = S.objs.filter(o => esSala(o) || o.tipo === 'tinglado').sort((a, b) => (a.nivel > b.nivel) - (a.nivel < b.nivel) || area(b) - area(a));
  const cub = S.objs.filter(o => esSala(o) && o.nivel !== 'PA').reduce((a, o) => a + area(o), 0);
  abrirDialogo(`<div class="dlg"><h2>Bases del proyecto</h2>
    <p class="nota">De dónde salen las medidas, qué se decidió y qué falta validar.</p>
    <h3>Fuentes</h3><ul class="vinetas">
      <li>Tu diseño en este diseñador (versión del 29 de noviembre), que amplió el anteproyecto con la línea de faena, salones, vestuarios, oficinas en planta alta y calles perimetrales.</li>
      <li>El anteproyecto original: nave, cámaras, balanzas, carga, oficinas, playón y Calle Nueva, a partir del Excalidraw, Edit 1 y fotos del sitio.</li></ul>
    <h3>Ordenamiento aplicado</h3><ul class="vinetas">
      <li>Muros de sectores vecinos alineados en una grilla común, sin cambiar la organización.</li>
      <li>Se quitaron una calle, un cantero y un árbol que habían quedado en el centro de la vista, dentro de las balanzas.</li>
      <li>Se quitaron racks, evaporadores y puertas de las cámaras 4 y 5 que habían quedado dentro de la faena limpia. La Cámara 4 recibió puerta, racks y evaporador en su nueva ubicación.</li>
      <li>El muro norte pasó de 3,40 m a 0,30 m de espesor. Se unió el ramal sur con la calle sur y se quitó el cantero suelto del estacionamiento.</li>
      <li>Nombres provisorios reemplazados: salones 10, 11 y 12 quedan como uso a definir; los dos vestuarios y las tres oficinas en planta alta tienen nombre propio.</li>
      <li>Se sumó el cuarto camión en la cuarta boca de carga.</li></ul>
    <h3>Superficies estimadas</h3>
    <div class="tabla"><table><thead><tr><th>Sector</th><th>Medidas</th><th>Superficie</th></tr></thead><tbody>${filas.map(o => `<tr><td>${esc(nm(o))}${o.nivel === 'PA' ? ' (PA)' : ''}</td><td>${nf(o.w, 1)} × ${nf(o.h, 1)} m</td><td>${num(Math.round(area(o)))} m²</td></tr>`).join('')}<tr><td><b>Cubierto en planta baja (salas)</b></td><td></td><td><b>${num(Math.round(cub))} m²</b></td></tr></tbody></table></div>
    <h3>Pendiente de validar</h3><ul class="pend">
      <li>Relevamiento planialtimétrico y orientación real del predio.</li>
      <li>Uso de los salones 10, 11 y 12.</li>
      <li>Estructura de la nave, de los tinglados y de las oficinas en planta alta.</li>
      <li>Cálculo frigorífico, sanitario, eléctrico y de efluentes; capacidad de faena.</li>
      <li>Maniobra de camiones con la flota real: las flechas son esquemáticas.</li>
      <li>Colores y versiones del logo, a validar con el manual de marca.</li></ul>
    <p class="nota">Anteproyecto para discutir la distribución. No apto para obra.</p>
    <div class="pie"><button class="btn" data-cerrar>Cerrar</button></div></div>`);
  dlg.classList.add('ancho');
}
dlg.addEventListener('close', () => dlg.classList.remove('ancho'));
$('#b-bases').onclick = abrirBases;
insp.addEventListener('click', e => {
  if (e.target.closest('[data-bases]')) { abrirBases(); return; }
  const p = e.target.closest('[data-pest]'); if (p) { S.insp = p.dataset.pest; inspector(); }
});

/* ---------- lámina A3, captura 3D e impresión ---------- */
const Lamina = (() => {
  const fecha = () => new Date().toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric' });
  function tokensClaros() { const t = $('#tokens').textContent, a = t.indexOf(':root{'), b = t.indexOf('}', a), m = {}; t.slice(a + 6, b).replace(/(--[\w-]+)\s*:\s*([^;]+);/g, (_, k, v) => { m[k] = v.trim(); }); return m; }
  const resolver = (s, m) => s.replace(/var\((--[\w-]+)\)/g, (_, n) => m[n] || '#888');
  function logo(x, y, alto) { const L = LOGO.h, b = L.b, f = { g: BRAND.rojo, n: BRAND.negro, c: BRAND.rojoOsc }; return `<svg x="${x}" y="${y}" width="${(alto * b[2] / b[3]).toFixed(2)}" height="${alto}" viewBox="${b.join(' ')}">` + L.p.map(q => `<path d="${q[0]}" fill="${f[q[1]]}"/>`).join('') + '</svg>'; }
  function engrosar(s, k) { return s.replace(/style="([^"]*)"/g, (m, st) => st.includes('vector-effect:none') ? m : 'style="' + st.replace(/stroke-width:([\d.]+)(px)?/g, (_, n, px) => 'stroke-width:' + (+n * k).toFixed(2) + (px || '')) + '"'); }
  function texto() {
    const W = 4200, H = 2970, m = 110, col = tokensClaros(), c = n => col[n] || '#888';
    const sel = S.sel; S.sel = new Set(); const nivel = S.nivel; const inner0 = cuerpoSVG(true); S.sel = sel; S.nivel = nivel;
    const ax = m, ay = 470, aw = 2930, ah = H - ay - 300, b = cajaObjs(), mg = 6;
    let vb = [b.x0 - mg, b.y0 - mg, b.x1 - b.x0 + 2 * mg, b.y1 - b.y0 + 2 * mg];
    if (vb[2] / vb[3] > aw / ah) { const nh = vb[2] * ah / aw; vb[1] -= (nh - vb[3]) / 2; vb[3] = nh; } else { const nw = vb[3] * aw / ah; vb[0] -= (nw - vb[2]) / 2; vb[2] = nw; }
    const k = aw / vb[2];
    const inner = engrosar(resolver(inner0, col), 2.2);
    const T = (x, y, s, st) => `<text x="${x}" y="${y}" style="${st}">${s}</text>`, F = "font-family:'Source Sans 3',sans-serif;";
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="420mm" height="297mm"><style>${$('#fuentes').textContent}*{vector-effect:non-scaling-stroke}</style><rect width="${W}" height="${H}" fill="#ffffff"/>`;
    s += logo(m, 120, 230);
    const lx = m + 230 * LOGO.h.b[2] / LOGO.h.b[3] + 90;
    s += `<line x1="${lx - 45}" y1="130" x2="${lx - 45}" y2="340" stroke="#e3e0db" stroke-width="4"/>`;
    s += T(lx, 238, esc(S.nombre), "font:400 118px 'DM Serif Display',Georgia,serif;fill:#1b1b1a") + T(lx, 316, 'PLANTA GENERAL · ANTEPROYECTO', F + 'font-weight:700;font-size:46px;letter-spacing:.16em;fill:#5d5a56');
    s += T(W - m, 228, esc(fecha()), F + 'font-weight:700;font-size:44px;fill:#1b1b1a;text-anchor:end') + T(W - m, 290, 'Medidas estimadas · No apto para obra', F + 'font-weight:600;font-size:36px;fill:#5d5a56;text-anchor:end');
    s += `<rect x="${m}" y="392" width="${W - 2 * m}" height="8" fill="${BRAND.rojo}"/>`;
    s += `<svg x="${ax}" y="${ay}" width="${aw}" height="${ah}" viewBox="${vb.map(n => n.toFixed(2)).join(' ')}">${inner}</svg><rect x="${ax}" y="${ay}" width="${aw}" height="${ah}" fill="none" stroke="#d8d4ce" stroke-width="3"/>`;
    const cx = ax + aw + 90, cw = W - m - cx; let y = ay + 40;
    const tit = t => { const r = T(cx, y, t, F + 'font-weight:700;font-size:36px;letter-spacing:.14em;fill:#5d5a56'); y += 26; return r + `<rect x="${cx}" y="${y - 8}" width="60" height="7" fill="${BRAND.rojo}"/>`; };
    const NOM = { '--f1': 'Producto: frío y balanzas', '--f2': 'Proceso y armado de pedidos', '--f3': 'Expedición a camiones', '--f4': 'Cajones y jaulas: sucios a limpios' };
    const cols = [...new Set(S.objs.filter(o => o.tipo === 'flecha').map(o => o.c || '--f2'))];
    s += tit('LEYENDA'); y += 50;
    cols.forEach(cc => { s += `<line x1="${cx}" y1="${y - 12}" x2="${cx + 90}" y2="${y - 12}" stroke="${cc.startsWith('--') ? c(cc) : cc}" stroke-width="12"/>` + T(cx + 120, y, esc(NOM[cc] || 'Flujo'), F + 'font-size:34px;fill:#1b1b1a'); y += 52; });
    s += `<rect x="${cx}" y="${y - 32}" width="90" height="30" fill="none" stroke="${c('--z-ofi')}" stroke-width="5" stroke-dasharray="14 8"/>` + T(cx + 120, y, 'Planta alta, en proyección', F + 'font-size:34px;fill:#1b1b1a'); y += 52;
    s += T(cx, y, 'Flechas esquemáticas, sin simulación.', F + 'font-size:30px;font-style:italic;fill:#5d5a56'); y += 80;
    s += tit('SUPERFICIES ESTIMADAS'); y += 46;
    const filas = S.objs.filter(o => esSala(o)).sort((a, b) => area(b) - area(a)).slice(0, 22);
    filas.forEach(o => { const cc = (o.c || TIPOS[o.tipo].c); const cv = cc.startsWith('--') ? c(cc) : cc; s += `<rect x="${cx}" y="${y - 28}" width="30" height="30" rx="5" fill="${cv}" fill-opacity=".3" stroke="${cv}" stroke-width="5"/>` + T(cx + 48, y, esc(nm(o)).slice(0, 34) + (o.nivel === 'PA' ? ' (PA)' : ''), F + 'font-size:30px;fill:#1b1b1a') + T(cx + cw, y, num(Math.round(area(o))) + ' m²', F + 'font-size:30px;font-weight:700;fill:#1b1b1a;text-anchor:end'); y += 44; });
    y += 40; s += tit('ESCALA GRÁFICA'); y += 60;
    const paso = k * 5 > 120 ? 5 : 10;
    for (let i = 0; i < 4; i++) s += `<rect x="${cx + i * paso * k}" y="${y - 22}" width="${paso * k}" height="22" fill="${i % 2 ? '#ffffff' : '#1b1b1a'}" stroke="#1b1b1a" stroke-width="3"/>`;
    [0, 1, 2, 3, 4].forEach(i => s += T(cx + i * paso * k, y + 44, i * paso + (i === 4 ? ' m' : ''), F + 'font-size:28px;fill:#1b1b1a;text-anchor:middle'));
    y += 92; s += T(cx, y, 'Escala aproximada 1:' + Math.round(10000 / k / 10) * 10 + ' en A3. Norte de plano;', F + 'font-size:28px;fill:#5d5a56') + T(cx, y + 40, 'orientación real a verificar.', F + 'font-size:28px;fill:#5d5a56');
    s += `<line x1="${m}" y1="${H - 170}" x2="${W - m}" y2="${H - 170}" stroke="#e3e0db" stroke-width="3"/>` + T(m, H - 110, 'El Pollito Casero · Anteproyecto para discutir la distribución. Sin relevamiento, sin cálculo estructural, frigorífico ni de maniobra.', F + 'font-size:32px;fill:#5d5a56');
    return s + '</svg>';
  }
  function aPNG(txt) {
    return new Promise((ok, mal) => { const im = new Image(); im.onload = () => { const cv = document.createElement('canvas'); cv.width = 4200; cv.height = 2970; const g = cv.getContext('2d'); g.drawImage(im, 0, 0, 4200, 2970); cv.toBlob(b => b ? ok(b) : mal(new Error('No se pudo generar la imagen.')), 'image/png'); }; im.onerror = () => mal(new Error('No se pudo dibujar la lámina.')); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(txt); });
  }
  const nombre = () => (S.nombre || 'planta').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'planta';
  return { texto, aPNG, nombre };
})();
if (window.claude) $('#exp-imprimir').hidden = true;
$('#m-archivo').addEventListener('click', async e => {
  const b = e.target.closest('[data-exp]'); if (!b) return;
  const k = b.dataset.exp, n = Lamina.nombre(), sinAlt = () => aviso('No se pudo descargar en este navegador.');
  try {
    if (k === 'lamina-svg') descargar(n + '-lamina-A3.svg', new Blob([Lamina.texto()], { type: 'image/svg+xml' }), sinAlt);
    if (k === 'lamina-png') { aviso('Generando lámina…'); descargar(n + '-lamina-A3.png', await Lamina.aPNG(Lamina.texto()), sinAlt); }
    if (k === 'captura-3d') {
      if ($('#vista-3d').hidden) { ponerVista('mix'); await new Promise(r => setTimeout(r, 1500)); }
      const blob = await Vista3D.captura(); if (!blob) { aviso('El modelo 3D no está disponible en este navegador.'); return; }
      descargar(n + '-3d.png', blob, sinAlt);
    }
    if (k === 'imprimir') { $('#impresion').innerHTML = Lamina.texto(); setTimeout(() => print(), 60); }
  } catch (err) { console.error(err); aviso(err.message || 'No se pudo exportar.'); }
});
