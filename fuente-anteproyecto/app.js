/* ============================================================
   FICHAS: función, vecinos y supuestos de cada sector.
   Se suman a SECTORES (misma fuente que usan el plano y el 3D).
   ============================================================ */
const EXTRA = {
  cam1: {
    funcion: 'Conservación de producto refrigerado, con circuito de frío propio.',
    vecinos: [['cam2', 'Comparte el tabique divisorio de panel PIR.'], ['bal', 'Su puerta abre al área central y alimenta la Balanza 2.'], ['lavado', 'Linda por el fondo con el tinglado de lavado.']],
    supuestos: ['Consigna de 0 a 2 °C a confirmar con la habilitación sanitaria.', 'Potencia frigorífica y equipos sin calcular.', 'Medidas tomadas del boceto, sin relevamiento.']
  },
  cam2: {
    funcion: 'Conservación refrigerada y respaldo de la Cámara 1 durante limpieza o mantenimiento.',
    vecinos: [['cam1', 'Comparte el tabique divisorio de panel PIR.'], ['bal', 'Su puerta abre al área central y alimenta la Balanza 1.'], ['lavado', 'Linda por el fondo con el tinglado de lavado.']],
    supuestos: ['Consigna de 0 a 2 °C a confirmar con la habilitación sanitaria.', 'Potencia frigorífica y equipos sin calcular.', 'Medidas tomadas del boceto, sin relevamiento.']
  },
  bal: {
    funcion: 'Pesaje, armado de pedidos y acopio de cajones limpios, entre las cámaras y la expedición.',
    vecinos: [['cam2', 'Recibe producto de la Cámara 2 en la Balanza 1.'], ['cam1', 'Recibe producto de la Cámara 1 en la Balanza 2.'], ['carga', 'Entrega los pedidos pesados a la franja de expedición.'], ['acc', 'Recibe al personal y los cajones limpios por el contrafrente.'], ['ofi', 'Las oficinas la miran desde la galería vidriada.']],
    supuestos: ['Ubicación de las fosas de balanza a validar con el proveedor.', 'Ambiente de 10 a 12 °C sugerido, sin cálculo térmico.', 'Pórticos existentes sin verificación estructural.']
  },
  carga: {
    funcion: 'Expedición: pulmón de pedidos ya pesados frente a cada una de las cuatro bocas.',
    vecinos: [['bal', 'Recibe los pedidos desde las dos balanzas.'], ['muelles', 'Entrega a los camiones por los Portones 1 a 4.'], ['ofi', 'Queda debajo de las oficinas elevadas.']],
    supuestos: ['Nivel de piso +1,10 m a confirmar con la altura de caja de la flota.', 'Cantidad de pallets por boca no calculada.']
  },
  muelles: {
    funcion: 'Cuatro bocas de carga alineadas sobre la fachada, con niveladora, abrigo y topes.',
    vecinos: [['carga', 'Del lado interior, la franja de expedición.'], ['playon', 'Del lado exterior, los camiones de culata bajo el alero.']],
    supuestos: ['Flota representada: camión rígido de unos 8 m. No se verificó el uso con semirremolque.', 'Separación de 4,00 m entre ejes a confirmar con la maniobra real.']
  },
  ofi: {
    funcion: 'Administración y control logístico, elevados sobre la fachada de carga con vista al playón.',
    vecinos: [['carga', 'Está construida encima de la zona de carga.'], ['bal', 'La galería vidriada mira a las balanzas.'], ['playon', 'El frente vidriado mira al playón y al portón general.']],
    supuestos: ['Interpretación: el Excalidraw dibuja las oficinas a la izquierda y Edit 1 las marca elevadas sobre la fachada. Se mantiene la decisión del anteproyecto: elevadas.', 'Estructura metálica propia sin cálculo.', 'Segunda salida de emergencia a definir.']
  },
  lavado: {
    funcion: 'Recepción de cajones sucios, lavado, escurrido y acopio de cajones limpios en el tinglado existente.',
    vecinos: [['porton', 'Los cajones sucios entran por el Portón General.'], ['cam1', 'Comparte el contrafrente con las cámaras.'], ['acc', 'Los cajones limpios vuelven a la nave por la rampa y su ingreso.']],
    supuestos: ['Estado de la estructura del tinglado existente sin relevar.', 'Caudal, temperatura y químicos del túnel de lavado sin definir.', 'Tratamiento de efluentes a definir.']
  },
  porton: {
    funcion: 'Ingreso operativo para retorno de cajones, insumos y residuos. El producto no sale por acá.',
    vecinos: [['lavado', 'Abre directo al sector de cajones sucios.'], ['playon', 'Se llega por la explanada contigua al playón.']],
    supuestos: ['Ancho de 6,60 m y recorrido del corredizo a verificar en obra.']
  },
  acc: {
    funcion: 'Ingreso del personal con filtro sanitario, e ingreso de cajones limpios.',
    vecinos: [['bal', 'Ambos accesos abren al área de balanzas.'], ['lavado', 'Los cajones limpios llegan por la rampa desde el tinglado.']],
    supuestos: ['Interpretación de dos recuadros sin rótulo del esquema.', 'Pendiente de rampa del 9 % a verificar.']
  },
  playon: {
    funcion: 'Estacionamiento de culata de cuatro camiones y maniobra, bajo alero extendido.',
    vecinos: [['muelles', 'Cada camión apoya en una boca.'], ['calle', 'Se entra desde el retorno y se sale por la mano de egreso.'], ['porton', 'La explanada lo conecta con el portón general.']],
    supuestos: ['Maniobra no simulada: las flechas de circulación son esquemáticas.', 'Desnivel de 1,10 m a resolver con topografía.', 'Orientación real del predio sin verificar.']
  },
  calle: {
    funcion: 'Circulación de sentido único: ingreso por la mano externa, retorno y egreso por la mano interna.',
    vecinos: [['playon', 'El ramal del retorno llega al playón.'], ['porton', 'Sirve también al portón general.']],
    supuestos: ['Radio del retorno pensado para camión rígido, sin verificación con software de maniobra.', 'Distancia a la subestación existente a verificar.', 'Trazado sin relevamiento topográfico.']
  }
};
SECTORES.forEach(s => Object.assign(s, EXTRA[s.id] || {}));

/* Recorrido del proceso, por etapas */
const ETAPAS = [
  { t: 'Cámaras frigoríficas', c: '--f1', ids: ['cam2', 'cam1'], flujo: 'f1', v3: 'interior', txt: 'El producto sale de cada cámara por su puerta propia hacia el área central. La Cámara 2 alimenta la Balanza 1 y la Cámara 1 la Balanza 2, sin cruzarse.' },
  { t: 'Balanzas y preparación', c: '--f2', ids: ['bal'], flujo: 'f2', v3: 'interior', txt: 'En las dos estaciones se pesa y se arma el pedido. De ahí pasa a la franja de expedición por pasillos de 3,00 m.' },
  { t: 'Expedición', c: '--f3', ids: ['carga'], flujo: 'f3', v3: 'interior', txt: 'Cada boca tiene su pulmón de pedidos ya pesados, para preparar sin mezclar repartos.' },
  { t: 'Camiones en las cuatro bocas', c: '--f3', ids: ['muelles', 'playon'], flujo: 'f3', v3: 'fachada', txt: 'Cuatro camiones refrigerados cargan en simultáneo, de culata, con niveladora y abrigo en cada boca.' },
  { t: 'Retorno y lavado de cajones', c: '--f4', ids: ['porton', 'lavado', 'acc'], flujo: 'f4', v3: 'interior', txt: 'Los cajones vuelven por el Portón General y avanzan en un solo sentido: sucios, lavado, escurrido y limpios. Entran a la nave por la rampa del contrafrente.' },
  { t: 'Circulación exterior', c: '--ci', ids: ['calle', 'playon'], flujo: 'circ', v3: 'aerea', txt: 'Sentido único: ingreso por la mano externa, retorno y playón, egreso por la mano interna. Las flechas son esquemáticas: la maniobra no está simulada ni verificada.' }
];

/* ============================================================
   INTERFAZ
   ============================================================ */
const App = (() => {
  const $ = id => document.getElementById(id);
  const panel = $('panel');
  const num = n => n.toLocaleString('es-AR', { maximumFractionDigits: 1 });
  const sup = s => s.area ? num(s.area) + ' m²' : '';
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const enVisor = !!window.claude;
  let actual = null, vista = 'plano', anim = !quieto;
  const capas = {};
  const R = { activo: false, i: 0, timer: 0, play: false };
  const sector = id => SECTORES.find(x => x.id === id);
  $('logo').innerHTML = logoSVG('h', BRAND.rojo, BRAND.negro, BRAND.rojoOsc);

  let tToast = 0;
  function aviso(t) { const el = $('toast'); el.textContent = t; el.classList.add('ver'); clearTimeout(tToast); tToast = setTimeout(() => el.classList.remove('ver'), 2400); }

  /* ---------- panel: resumen y fichas ---------- */
  function resumen() {
    const grupos = [['PB', 'Planta baja'], ['PA', 'Planta alta'], ['EXT', 'Exterior']];
    const li = p => SECTORES.filter(s => s.planta === p).map(s => `<li><button data-id="${s.id}" style="--c:var(${s.color})"><i></i><span>${s.nombre}</span><small>${sup(s)}</small></button></li>`).join('');
    panel.innerHTML = `<h2>Sectores de la planta</h2>
      <p class="entrada">Elegí un sector en la lista, el plano o el modelo para ver su ficha. La selección se mantiene al cambiar de vista.</p>
      <div class="resumenD"><div><b>1.040</b><span>m² de nave</span></div><div><b>4</b><span>bocas de carga</span></div><div><b>2</b><span>balanzas</span></div></div>
      ${grupos.map(([p, n]) => `<div class="grupoS"><p>${n}</p><ul class="lista">${li(p)}</ul></div>`).join('')}
      <h3>Medidas</h3>
      <p class="nota">Todas las medidas son estimadas, a partir del boceto y de fotos. Las fuentes, las decisiones de interpretación y lo que falta validar están en <button class="enlace" data-bases>Bases del proyecto</button>.</p>`;
  }
  function ficha(s) {
    const pl = { PB: 'Planta baja', PA: 'Planta alta', EXT: 'Exterior' }[s.planta];
    const vec = (s.vecinos || []).map(([id, t]) => { const v = sector(id); return v ? `<button data-id="${id}" style="--c:var(${v.color})"><i></i><b>${v.nombre}</b><small>${t}</small></button>` : ''; }).join('');
    panel.innerHTML = `<div style="--c:var(${s.color})">
      <button class="volver" id="volver"><svg class="ico" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>Todos los sectores</button>
      <p class="tag"><i></i>${pl} · ${s.estado}</p><h2>${s.nombre}</h2>
      <p class="funcion">${s.funcion || s.resumen}</p>
      <dl class="datos"><dt>Medidas propuestas</dt><dd>${s.medidas}</dd>${s.area ? `<dt>Superficie</dt><dd>${s.id === 'calle' ? '≈ ' : ''}${sup(s)}</dd>` : ''}</dl>
      <p class="nota">${s.resumen}</p>
      ${vec ? `<h3>Relación con sectores vecinos</h3><div class="vecinos">${vec}</div>` : ''}
      <h3>Criterios constructivos</h3><ul class="vinetas">${s.obra.map(x => `<li>${x}</li>`).join('')}</ul>
      <h3>Recomendaciones operativas</h3><ul class="vinetas">${s.uso.map(x => `<li>${x}</li>`).join('')}</ul>
      ${s.supuestos ? `<h3>Supuestos a validar</h3><ul class="pend">${s.supuestos.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}</div>`;
    $('volver').onclick = () => elegir(null);
  }
  function elegir(id, desdeRecorrido) {
    if (R.activo && !desdeRecorrido) salirRecorrido(true);
    actual = id || null;
    const s = sector(id);
    s ? ficha(s) : resumen();
    panel.scrollTop = 0;
    if (s && s.id === 'ofi' && !capas.pa) ponerCapa('pa', true);
    Plano.marcar(actual ? [actual] : []);
    Modelo.marcar(actual ? [actual] : []);
    if (s && vista === 'plano') Plano.mostrar([actual]);
  }
  panel.addEventListener('click', e => {
    const b = e.target.closest('[data-id]'); if (b) { elegir(b.dataset.id); return; }
    if (e.target.closest('[data-bases]')) abrirBases();
  });

  /* ---------- recorrido por etapas ---------- */
  function panelRecorrido() {
    const e = ETAPAS[R.i];
    panel.innerHTML = `<button class="volver" id="r-salir"><svg class="ico" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>Salir del recorrido</button>
      <h2>Recorrido del proceso</h2>
      <p class="entrada">Cámaras, balanzas, expedición y camiones. Después, el circuito separado de cajones y la circulación exterior.</p>
      <div class="etapas">${ETAPAS.map((x, i) => `<button data-etapa="${i}" style="--c:var(${x.c})" ${i === R.i ? 'aria-current="step"' : ''}><span class="n">${i + 1}</span><b>${x.t}</b></button>`).join('')}</div>
      <div class="etapaTxt" style="--c:var(${e.c})"><h4>${R.i + 1}. ${e.t}</h4><p>${e.txt}</p></div>
      <div class="controles">
        <button class="b" id="r-ant" ${R.i ? '' : 'disabled'}>Anterior</button>
        <button class="b prim" id="r-sig">${R.i < ETAPAS.length - 1 ? 'Siguiente' : 'Terminar'}</button>
        <button class="b" id="r-play" aria-pressed="${R.play}">${R.play ? 'Pausar' : 'Reproducir'}</button>
      </div>
      <div class="progreso" aria-hidden="true"><i id="r-prog"></i></div>
      <p class="nota" style="margin-top:12px">${quieto ? 'Tu sistema pide reducir el movimiento: las etapas avanzan solo a mano y la cámara no vuela.' : 'Reproducir avanza una etapa cada 8 segundos.'}</p>`;
    $('r-salir').onclick = () => salirRecorrido();
    $('r-ant').onclick = () => irEtapa(R.i - 1);
    $('r-sig').onclick = () => R.i < ETAPAS.length - 1 ? irEtapa(R.i + 1) : salirRecorrido();
    $('r-play').onclick = () => { R.play = !R.play; programar(); panelRecorrido(); };
    panel.querySelectorAll('[data-etapa]').forEach(b => b.onclick = () => irEtapa(+b.dataset.etapa));
    const pg = $('r-prog');
    if (R.play && pg) { pg.style.transition = 'none'; pg.style.width = '0'; requestAnimationFrame(() => requestAnimationFrame(() => { pg.style.transition = 'width 8s linear'; pg.style.width = '100%'; })); }
  }
  function programar() {
    clearTimeout(R.timer);
    if (R.play && R.activo) R.timer = setTimeout(() => { if (R.i < ETAPAS.length - 1) irEtapa(R.i + 1); else { R.play = false; panelRecorrido(); } }, 8000);
  }
  function irEtapa(i) {
    R.i = Math.max(0, Math.min(ETAPAS.length - 1, i));
    const e = ETAPAS[R.i];
    actual = null;
    if (e.flujo === 'circ') ponerCapa('circ', true); else ponerCapa('flujo', true);
    Plano.marcar(e.ids); Plano.foco(e.flujo);
    Modelo.marcar(e.ids); Modelo.foco(e.flujo);
    if (vista === 'plano') Plano.encuadrar(e.ids); else Modelo.vista(e.v3);
    panelRecorrido(); programar();
  }
  function iniciarRecorrido() {
    R.activo = true; R.play = false; $('b-recorrido').setAttribute('aria-pressed', 'true');
    if (!$('app').classList.contains('sin-panel') || true) mostrarPanel(true);
    irEtapa(0);
  }
  function salirRecorrido(silencio) {
    R.activo = false; R.play = false; clearTimeout(R.timer); $('b-recorrido').setAttribute('aria-pressed', 'false');
    Plano.foco(null); Modelo.foco(null);
    if (!silencio) elegir(null);
  }
  $('b-recorrido').onclick = () => R.activo ? salirRecorrido() : iniciarRecorrido();

  /* ---------- capas y leyenda ---------- */
  function ponerCapa(id, on) {
    capas[id] = on;
    const c = $('capa-' + id + '-chk'); if (c) c.checked = on;
    Plano.capa(id, on);
  }
  function leyenda() {
    const fl = Object.entries(TIPOS_FLUJO).map(([k, v]) => `<li style="--c:var(--${k})"><i></i>${v}</li>`).join('');
    const html = `<li class="t">Flujo logístico</li>${fl}
      <li class="t">Circulación de camiones</li>
      <li style="--c:var(--ci)"><i></i>Ingreso</li><li style="--c:var(--ci)"><i class="d"></i>Retroceso al muelle</li><li style="--c:var(--ce)"><i></i>Egreso</li>
      <li><small>Trayectorias esquemáticas, no simuladas.</small></li>
      <li class="t">Lectura</li>
      <li style="--c:var(--sel)"><i class="sq"></i>Sector seleccionado</li>
      <li style="--c:var(--z-ofi)"><i class="sq"></i>Oficinas, planta alta (transparente)</li>`;
    document.querySelectorAll('.ley').forEach(u => u.innerHTML = html);
  }

  /* ---------- popovers ---------- */
  const pops = [['b-capas', 'pop-capas'], ['b-ayuda2d', 'pop-ayuda2d'], ['b-ayuda3d', 'pop-ayuda3d'], ['b-exportar', 'm-exportar']];
  function cerrarPops(salvo) { pops.forEach(([b, p]) => { if (p !== salvo) { $(p).hidden = true; $(b).setAttribute('aria-expanded', 'false'); } }); }
  pops.forEach(([b, p]) => $(b).addEventListener('click', e => {
    e.stopPropagation(); const abrir = $(p).hidden; cerrarPops(p); $(p).hidden = !abrir; $(b).setAttribute('aria-expanded', abrir);
    if (abrir && p === 'm-exportar') $(p).querySelector('[role="menuitem"]:not([hidden])').focus();
  }));
  document.addEventListener('click', e => { if (!e.target.closest('.pop,[role="menu"]')) cerrarPops(); });
  $('m-exportar').addEventListener('keydown', e => {
    const it = [...$('m-exportar').querySelectorAll('[role="menuitem"]:not([hidden])')], i = it.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); it[(i + 1) % it.length].focus(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); it[(i - 1 + it.length) % it.length].focus(); }
  });

  /* ---------- panel lateral y presentación ---------- */
  function mostrarPanel(on) { $('app').classList.toggle('sin-panel', !on); $('b-panel').setAttribute('aria-pressed', on); }
  $('b-panel').onclick = () => mostrarPanel($('app').classList.contains('sin-panel'));
  function presentar(on) {
    document.body.classList.toggle('presenta', on); $('b-presentar').setAttribute('aria-pressed', on);
    $('b-presentar').querySelector('.txt').textContent = on ? 'Salir de presentación' : 'Presentación'; $('b-presentar').setAttribute('aria-label', on ? 'Salir de presentación' : 'Presentación');
    if (on) { cerrarPops(); aviso('Modo presentación. Esc para salir.'); }
  }
  $('b-presentar').onclick = () => presentar(!document.body.classList.contains('presenta'));

  /* ---------- animación ---------- */
  function ponerAnim(on) {
    anim = on; Plano.anim(on); Modelo.anim(on);
    const b = $('b-anim'); b.setAttribute('aria-pressed', !on);
    b.querySelector('.txt').textContent = on ? 'Pausar animación' : 'Reanudar animación'; b.setAttribute('aria-label', b.querySelector('.txt').textContent); b.title = b.querySelector('.txt').textContent;
    b.querySelector('svg').innerHTML = on ? '<path d="M9 6v12M15 6v12"/>' : '<path d="M8 5l11 7-11 7z"/>';
  }
  $('b-anim').onclick = () => ponerAnim(!anim);

  /* ---------- bases del proyecto ---------- */
  function abrirBases() {
    const filas = [['Nave (balanzas, carga y cámaras)', '40,00 × 26,00 m', '1.040 m²'], ['Cámara Frigorífica 1', '20,50 × 5,80 m', '118,9 m²'], ['Cámara Frigorífica 2', '19,50 × 5,80 m', '113,1 m²'], ['Balanzas y preparación', '32,50 × 20,20 m', '656,5 m²'], ['Zona de carga', '7,50 × 20,20 m', '151,5 m²'], ['Oficinas elevadas (NPT +5,60)', '10,00 × 13,00 m', '108,9 m²'], ['Tinglado de lavado', '36,00 × 7,00 m', '252 m²'], ['Playón de maniobras', '14,00 × 23,20 m', '324,8 m²'], ['Alero sobre el playón', '7,00 m de vuelo', '—'], ['Calle Nueva', '≈ 5,00 m por mano', '≈ 713 m²'], ['Retorno', 'radio exterior ≈ 9,00 m', '—'], ['Bocas de carga', '4, cada 4,00 m', '—'], ['Nivel de muelle', '+1,10 m sobre el playón', '—']];
    $('bases').innerHTML = `<header><div><h2 id="bases-tit">Bases del proyecto</h2><p class="nota" style="margin-top:6px">De dónde salen las medidas, qué se decidió y qué falta validar.</p></div><button class="cerrar" id="bases-cerrar">Cerrar</button></header>
      <h3>Fuentes</h3><ul class="vinetas">
        <li>Excalidraw del esquema general: proporciones de la nave, a 3,65 cm por unidad, que dan portones cada 4,00 m.</li>
        <li>Edit 1 sobre foto: ubicación de los portones, de las oficinas (la “O”) y de la Calle Nueva (la “C”).</li>
        <li>Fotos del sitio: fachada actual de unos 12,50 m, usando a las personas como escala.</li></ul>
      <h3>Decisiones de interpretación</h3><ul class="vinetas">
        <li>Oficinas: el Excalidraw las dibuja a la izquierda y Edit 1 las marca elevadas sobre la fachada de carga. Se mantiene la decisión del anteproyecto: elevadas, con vista al playón. No es una coincidencia exacta entre los bocetos.</li>
        <li>La fachada actual no alcanza para cuatro muelles más la cámara, así que la nave se extiende 13,50 m hacia el lado opuesto al tinglado.</li>
        <li>Los dos recuadros sin rótulo del contrafrente se interpretan como acceso de personal e ingreso de cajones limpios.</li>
        <li>Flota representada: camiones rígidos refrigerados de unos 8 m. No se comprobó el uso con semirremolques.</li>
        <li>Las flechas de circulación son esquemáticas. No hay simulación de maniobra.</li>
        <li>El norte del dibujo es un norte de plano. La orientación geográfica real está sin verificar.</li></ul>
      <h3>Cotas estimadas</h3><div class="tabla"><table><thead><tr><th>Elemento</th><th>Medida</th><th>Superficie</th></tr></thead><tbody>${filas.map(f => `<tr><td>${f[0]}</td><td>${f[1]}</td><td>${f[2]}</td></tr>`).join('')}</tbody></table></div>
      <h3>Pendiente de validar</h3><ul class="pend">
        <li>Relevamiento planialtimétrico del predio y de la nave existente.</li>
        <li>Verificación estructural de pórticos y del tinglado existente.</li>
        <li>Cálculo frigorífico, eléctrico y sanitario.</li>
        <li>Maniobra de camiones con la flota real.</li>
        <li>Habilitación sanitaria y proyecto de seguridad e higiene.</li></ul>
      <p class="nota" style="margin-top:14px">No apto para obra. Es un anteproyecto para discutir la distribución.</p>`;
    $('bases-cerrar').onclick = () => $('dlg-bases').close();
    $('dlg-bases').showModal(); $('bases-cerrar').focus();
  }
  $('b-bases').onclick = abrirBases;
  $('dlg-bases').addEventListener('click', e => { if (e.target === $('dlg-bases')) $('dlg-bases').close(); });

  /* ---------- exportaciones ---------- */
  if (enVisor) $('exp-imprimir').hidden = true;
  $('m-exportar').addEventListener('click', async e => {
    const b = e.target.closest('[data-exp]'); if (!b) return;
    cerrarPops(); const k = b.dataset.exp;
    try {
      if (k === 'plano-svg') await Exportar.planoSVG();
      if (k === 'lamina-svg') await Exportar.laminaSVG();
      if (k === 'lamina-png') { aviso('Generando lámina…'); await Exportar.laminaPNG(); }
      if (k === 'captura-3d') {
        if (vista !== 'modelo') { ver('modelo'); await new Promise(r => setTimeout(r, 900)); }
        await Exportar.captura3D();
      }
      if (k === 'imprimir') Exportar.imprimir();
    } catch (err) { console.error(err); aviso(err && err.message ? err.message : 'No se pudo exportar.'); }
  });

  /* ---------- pestañas ---------- */
  const tabs = [$('tab-plano'), $('tab-modelo')];
  function ver(n) {
    vista = n; const m = n === 'modelo';
    tabs[0].setAttribute('aria-selected', !m); tabs[1].setAttribute('aria-selected', m);
    tabs[0].tabIndex = m ? -1 : 0; tabs[1].tabIndex = m ? 0 : -1;
    $('vista-plano').hidden = m; $('vista-modelo').hidden = !m;
    cerrarPops();
    if (m) setTimeout(() => { Modelo.mostrar(); Modelo.marcar(R.activo ? ETAPAS[R.i].ids : actual ? [actual] : []); Modelo.foco(R.activo ? ETAPAS[R.i].flujo : null); Modelo.anim(anim); }, 30);
    else Modelo.ocultar();
  }
  const deHash = () => ver(location.hash === '#modelo' ? 'modelo' : 'plano');
  const ir = n => { try { history.replaceState(null, '', '#' + n); } catch (e) { /* sin historial */ } ver(n); };
  tabs[0].onclick = () => ir('plano'); tabs[1].onclick = () => ir('modelo');
  tabs.forEach((t, i) => t.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const o = tabs[1 - i]; o.focus(); o.click(); } }));
  window.addEventListener('hashchange', deHash);

  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || $('dlg-bases').open) return;
    if (pops.some(([, p]) => !$(p).hidden)) { cerrarPops(); return; }
    if (document.body.classList.contains('presenta')) { presentar(false); return; }
    if (R.activo) { salirRecorrido(); return; }
    if (actual) elegir(null);
  });
  document.addEventListener('keydown', e => {
    if (vista !== 'plano' || e.target.closest('input,select,textarea,dialog')) return;
    if (e.key === '+' || e.key === '=') Plano.zoom(1 / 1.25); else if (e.key === '-') Plano.zoom(1.25);
  });

  function iniciar() {
    $('capas').innerHTML = CAPAS.map(c => `<label><input type="checkbox" id="capa-${c.id}-chk" ${c.on ? 'checked' : ''}><i style="--c:var(${c.c})"></i>${c.nombre}</label>`).join('');
    CAPAS.forEach(c => { $('capa-' + c.id + '-chk').onchange = e => ponerCapa(c.id, e.target.checked); ponerCapa(c.id, c.on); });
    leyenda();
    $('z-mas').onclick = () => Plano.zoom(1 / 1.3); $('z-menos').onclick = () => Plano.zoom(1.3);
    $('z-planta').onclick = () => Plano.vista('planta'); $('z-predio').onclick = () => Plano.vista('predio');
    ponerAnim(anim);
    resumen(); deHash();
  }
  return { elegir, iniciar, aviso, get capas() { return capas; } };
})();

/* ============================================================
   EXPORTACIONES: plano SVG, lámina A3 (SVG y PNG), captura 3D
   ============================================================ */
const Exportar = (() => {
  const fecha = () => new Date().toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric' });
  const num = n => n.toLocaleString('es-AR', { maximumFractionDigits: 1 });
  function tokensClaros() {
    const t = document.getElementById('tokens').textContent, a = t.indexOf(':root{'), b = t.indexOf('}', a);
    const m = {}; t.slice(a + 6, b).replace(/(--[\w-]+)\s*:\s*([^;]+);/g, (_, k, v) => { m[k] = v.trim(); });
    return m;
  }
  const resolver = (css, m) => css.replace(/var\((--[\w-]+)\)/g, (_, n) => m[n] || '#888');
  function estilo() {
    const m = tokensClaros();
    const plano = document.getElementById('estilo-plano').textContent.replace(/#svg/g, '.plano');
    return '<style>' + document.getElementById('fuentes').textContent + resolver(plano, m) + '</style>';
  }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function logo(x, y, alto) {
    const L = LOGO.h, b = L.b, f = { g: BRAND.rojo, n: BRAND.negro, c: BRAND.rojoOsc };
    return `<svg x="${x}" y="${y}" width="${(alto * b[2] / b[3]).toFixed(2)}" height="${alto}" viewBox="${b.join(' ')}">` + L.p.map(q => `<path d="${q[0]}" fill="${f[q[1]]}"/>`).join('') + '</svg>';
  }
  async function descargar(nombre, blob) {
    let dl = null;
    if (window.claude && claude.use) { try { dl = await claude.use('downloads'); } catch (e) { dl = null; } }
    if (dl) {
      try { await dl.save({ filename: nombre, data: blob }); App.aviso('Archivo listo: ' + nombre); return; }
      catch (err) { if (err && err.code === 'declined') { App.aviso('Descarga cancelada'); return; } }
    }
    const u = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = u; a.download = nombre; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 5000);
    App.aviso('Descargado: ' + nombre);
  }
  function aPNG(svgTxt, ancho, alto) {
    return new Promise((ok, mal) => {
      const im = new Image();
      im.onload = () => { const c = document.createElement('canvas'); c.width = ancho; c.height = alto; const g = c.getContext('2d'); g.fillStyle = '#ffffff'; g.fillRect(0, 0, ancho, alto); g.drawImage(im, 0, 0, ancho, alto); c.toBlob(b => b ? ok(b) : mal(new Error('No se pudo generar la imagen.')), 'image/png'); };
      im.onerror = () => mal(new Error('No se pudo dibujar la lámina.'));
      im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgTxt);
    });
  }
  /* plano con encabezado de marca */
  function planoTxt() {
    const { inner, vb, conPA } = Plano.contenido({});
    const cab = 130, x = vb[0], y = vb[1] - cab, w = vb[2], h = vb[3] + cab;
    return `<svg xmlns="http://www.w3.org/2000/svg" class="plano${conPA ? ' conPA' : ''}" viewBox="${x} ${y} ${w} ${h}" width="420mm" height="${(420 * h / w).toFixed(1)}mm">${estilo()}
      <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#ffffff"/>
      ${logo(x + 22, y + 22, 74)}
      <text x="${x + 250}" y="${y + 56}" style="font:400 40px 'DM Serif Display',Georgia,serif;fill:#1b1b1a">Ampliación de planta · Plano en planta</text>
      <text x="${x + 250}" y="${y + 86}" style="font:600 17px 'Source Sans 3',sans-serif;letter-spacing:.14em;fill:#5d5a56">ANTEPROYECTO · MEDIDAS ESTIMADAS · NO APTO PARA OBRA · ${esc(fecha().toUpperCase())}</text>
      <rect x="${x}" y="${y + cab - 14}" width="${w}" height="4" fill="${BRAND.rojo}"/>
      <g>${inner}</g></svg>`;
  }
  /* lámina A3 apaisada: 4200 × 2970 unidades = 420 × 297 mm */
  function laminaTxt() {
    const W = 4200, H = 2970, m = 110;
    const { inner, vb: vb0, conPA } = Plano.contenido({ sinEscala: true });
    const ax = m, ay = 470, aw = 2930, ah = H - ay - 300;
    const nh = vb0[2] * ah / aw, vb = nh > vb0[3] ? [vb0[0], vb0[1] - (nh - vb0[3]) / 2, vb0[2], nh] : vb0;
    const k = Math.min(aw / vb[2], ah / vb[3]), pw = vb[2] * k, ph = vb[3] * k, px = ax + (aw - pw) / 2, py = ay + (ah - ph) / 2;
    const mU = 20 * k; /* unidades de lámina por metro */
    const col = tokensClaros(), c = n => col[n] || '#888';
    const T = (x, y, s, st) => `<text x="${x}" y="${y}" style="${st}">${s}</text>`;
    const S = "font-family:'Source Sans 3',sans-serif;";
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="420mm" height="297mm">${estilo()}<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    /* encabezado */
    s += logo(m, 120, 230);
    const lx = m + 230 * LOGO.h.b[2] / LOGO.h.b[3] + 90;
    s += `<line x1="${lx - 45}" y1="130" x2="${lx - 45}" y2="340" stroke="#e3e0db" stroke-width="4"/>`;
    s += T(lx, 238, 'Ampliación de planta', "font:400 118px 'DM Serif Display',Georgia,serif;fill:#1b1b1a");
    s += T(lx, 316, 'PLANTA GENERAL · ANTEPROYECTO', S + 'font-weight:700;font-size:46px;letter-spacing:.16em;fill:#5d5a56');
    s += T(W - m, 228, esc(fecha()), S + 'font-weight:700;font-size:44px;fill:#1b1b1a;text-anchor:end');
    s += T(W - m, 290, 'Medidas estimadas por foto y boceto · No apto para obra', S + 'font-weight:600;font-size:36px;fill:#5d5a56;text-anchor:end');
    s += `<rect x="${m}" y="392" width="${W - 2 * m}" height="8" fill="${BRAND.rojo}"/>`;
    /* plano */
    s += `<rect x="${ax}" y="${ay}" width="${aw}" height="${ah}" fill="${c('--hoja')}" stroke="#e3e0db" stroke-width="3"/>`;
    s += `<svg class="plano${conPA ? ' conPA' : ''}" x="${px}" y="${py}" width="${pw}" height="${ph}" viewBox="${vb.join(' ')}">${inner}</svg>`;
    /* columna derecha */
    const cx = ax + aw + 90, cw = W - m - cx;
    let y = ay + 40;
    const tit = t => { const r = T(cx, y, t, S + 'font-weight:700;font-size:36px;letter-spacing:.14em;fill:#5d5a56'); y += 26; return r + `<rect x="${cx}" y="${y - 8}" width="60" height="7" fill="${BRAND.rojo}"/>`; };
    s += tit('LEYENDA'); y += 50;
    const lin = (color, txt, guion) => { const r = `<line x1="${cx}" y1="${y - 12}" x2="${cx + 90}" y2="${y - 12}" stroke="${color}" stroke-width="12" ${guion ? 'stroke-dasharray="22 12"' : ''}/>` + T(cx + 120, y, txt, S + 'font-size:36px;fill:#1b1b1a'); y += 56; return r; };
    Object.entries(TIPOS_FLUJO).forEach(([kf, v]) => s += lin(c('--' + kf), v));
    s += lin(c('--ci'), 'Ingreso de camiones'); s += lin(c('--ci'), 'Retroceso al muelle', true); s += lin(c('--ce'), 'Egreso de camiones');
    s += T(cx, y, 'Trayectorias esquemáticas, sin simulación de maniobra.', S + 'font-size:30px;font-style:italic;fill:#5d5a56'); y += 90;
    s += tit('SUPERFICIES ESTIMADAS'); y += 50;
    SECTORES.filter(x => x.area).forEach(x => {
      s += `<rect x="${cx}" y="${y - 30}" width="34" height="34" rx="6" fill="${c(x.color)}" fill-opacity=".3" stroke="${c(x.color)}" stroke-width="5"/>` + T(cx + 56, y, esc(x.nombre), S + 'font-size:34px;fill:#1b1b1a') + T(cx + cw, y, num(x.area) + ' m²', S + 'font-size:34px;font-weight:700;fill:#1b1b1a;text-anchor:end;font-variant-numeric:tabular-nums');
      y += 52;
    });
    y += 40;
    s += tit('ESCALA GRÁFICA'); y += 60;
    for (let i = 0; i < 4; i++) s += `<rect x="${cx + i * 5 * mU}" y="${y - 22}" width="${5 * mU}" height="22" fill="${i % 2 ? '#ffffff' : '#1b1b1a'}" stroke="#1b1b1a" stroke-width="3"/>`;
    [0, 5, 10, 15, 20].forEach(v => s += T(cx + v * mU, y + 44, v + (v === 20 ? ' m' : ''), S + 'font-size:30px;fill:#1b1b1a;text-anchor:middle'));
    y += 96;
    s += T(cx, y, 'Escala aproximada 1:' + Math.round(1000 / (mU / 10)) + ' en A3.', S + 'font-size:30px;fill:#5d5a56'); y += 44;
    s += T(cx, y, 'Norte de plano. Orientación real a verificar.', S + 'font-size:30px;fill:#5d5a56'); y += 44;
    s += T(cx, y, 'Oficinas elevadas sobre la fachada de carga,', S + 'font-size:30px;fill:#5d5a56'); y += 40;
    s += T(cx, y, 'según la decisión del anteproyecto.', S + 'font-size:30px;fill:#5d5a56');
    /* pie */
    s += `<line x1="${m}" y1="${H - 170}" x2="${W - m}" y2="${H - 170}" stroke="#e3e0db" stroke-width="3"/>`;
    s += T(m, H - 110, 'El Pollito Casero · Ampliación de planta · Anteproyecto para discutir la distribución. Sin relevamiento, sin cálculo estructural ni frigorífico.', S + 'font-size:32px;fill:#5d5a56');
    s += `</svg>`;
    return s;
  }
  return {
    async planoSVG() { await descargar('planta-pollito-casero-plano.svg', new Blob([planoTxt()], { type: 'image/svg+xml' })); },
    async laminaSVG() { await descargar('planta-pollito-casero-lamina-A3.svg', new Blob([laminaTxt()], { type: 'image/svg+xml' })); },
    async laminaPNG() { await descargar('planta-pollito-casero-lamina-A3.png', await aPNG(laminaTxt(), 4200, 2970)); },
    async captura3D() { const b = await Modelo.captura(); if (!b) throw new Error('El modelo 3D no está disponible en este navegador.'); await descargar('planta-pollito-casero-3d.png', b); },
    imprimir() { document.getElementById('impresion').innerHTML = laminaTxt(); setTimeout(() => window.print(), 60); },
    laminaTxt, planoTxt, aPNG
  };
})();

App.iniciar();
