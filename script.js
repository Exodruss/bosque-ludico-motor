/* script.js — Juego completo (Reto1..Reto6) + Diploma + Créditos */

/* ---------------- Datos globales ---------------- */

// Reto 1
const palabrasOriginal = [
  "Motricidad gruesa",
  "Motricidad fina",
  "Equilibrio",
  "Praxis",
  "Coordinación bilateral",
  "Juego",
  "Planificación motora",
  "Autonomía"
];

const definicionesOriginal = [
  "Movimientos amplios que fortalecen control postural.",
  "Habilidades de precisión con manos y dedos.",
  "Capacidad para mantener estabilidad al moverse.",
  "Organizar y ejecutar una secuencia de acciones.",
  "Usar ambas manos de forma coordinada en una tarea.",
  "Actividad motivadora que facilita el aprendizaje motor.",
  "Pensar y anticipar cómo realizar un movimiento.",
  "Favorece independencia en actividades significativas."
];

const colores = ["#ff6b6b","#6b9bff","#ffc86b","#8aff6b","#b56bff","#ff6bbf","#6bffd6","#ffa36b"];

// Reto 2
let actividadesSeguras = [
  "Circuitos de obstáculos suaves",
  "Caminar en líneas o huellas marcadas",
  "Lanzar y atrapar pelotas blandas",
  "Secuencias de movimientos simples"
];

const actividadesInseguras = [
  "Saltar desde superficies altas",
  "Correr rápidamente en espacios reducidos",
  "Jugar en columpios muy altos",
  "Trepar estructuras sin supervisión",
  "Lanzar objetos duros o pesados",
  "Girar o dar vueltas muy rápido",
  "Jugar cerca de superficies resbalosas",
  "Encender luces intermitentes o muy brillantes",
  "Subirse a muebles inestables",
  "Jugar cerca de bordes o escaleras sin apoyo",
  "Realizar movimientos bruscos sin control postural",
  "Juegos competitivos que impliquen empujar o choque físico"
];

// Reto 3
const r3CorrectSequence = [
  "Tomar el cordón",
  "Sostener la pieza",
  "Alinear orificio",
  "Insertar la pieza",
  "Tirar suavemente"
];

// Reto 4
const r4Tarjetas = [
  { text: "Respiración profunda", correct: "regulador" },
  { text: "Saltos rápidos", correct: "activador" },
  { text: "Estiramientos suaves", correct: "regulador" },
  { text: "Girar sobre sí mismo", correct: "activador" },
  { text: "Presión profunda", correct: "regulador" },
  { text: "Luces intermitentes", correct: "activador" },
  { text: "Caminar en líneas marcadas", correct: "regulador" },
  { text: "Empujar con fuerza en juegos", correct: "activador" }
];

/* ---------------- Utilidades ---------------- */
function mezclar(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ---------------- Reto 1 (Emparejar) ---------------- */
let palabrasDesordenadas = [];
let definicionesDesordenadas = [];
let asignaciones = {};
let defIndexToPalabra = {};
let definicionSeleccionadaIndex = null;

function iniciarJuego() {
  hideAllScreens();
  document.getElementById('pantallaReto1').style.display = 'block';
  cargarReto1();
}

function cargarReto1() {
  palabrasDesordenadas = mezclar(palabrasOriginal);
  definicionesDesordenadas = mezclar(definicionesOriginal.map((t,i)=>({text:t, origIndex:i})));
  asignaciones = {}; defIndexToPalabra = {}; definicionSeleccionadaIndex = null;

  const lp = document.getElementById('listaPalabras'); lp.innerHTML = '';
  const ld = document.getElementById('listaDefiniciones'); ld.innerHTML = '';

  palabrasDesordenadas.forEach(p=>{
    const d = document.createElement('div'); d.className='item'; d.textContent=p; d.dataset.palabra=p;
    d.addEventListener('click', ()=> {
      if (asignaciones[p] !== undefined) { desasignarPalabra(p); return; }
      if (definicionSeleccionadaIndex === null) { alert('Primero selecciona una definición a la derecha.'); return; }
      const defObj = definicionesDesordenadas[definicionSeleccionadaIndex];
      if (defIndexToPalabra[defObj.origIndex] !== undefined) { alert('Esa definición ya está asignada a otra palabra.'); limpiarSeleccionDefinicion(); return; }
      asignaciones[p]=defObj.origIndex; defIndexToPalabra[defObj.origIndex]=p;
      aplicarColorPareja(p, defObj.origIndex);
      const defDiv = document.querySelectorAll('#listaDefiniciones .item')[definicionSeleccionadaIndex];
      if (defDiv) { defDiv.classList.add('disabled'); defDiv.classList.remove('seleccionado'); }
      definicionSeleccionadaIndex = null;
    });
    lp.appendChild(d);
  });

  definicionesDesordenadas.forEach((defObj, idx)=>{
    const d = document.createElement('div'); d.className='item'; d.textContent=defObj.text; d.dataset.defOrigIndex=defObj.origIndex; d.dataset.defIdx=idx;
    d.addEventListener('click', ()=> {
      if (d.classList.contains('disabled')) return;
      document.querySelectorAll('#listaDefiniciones .item').forEach(el=>el.classList.remove('seleccionado'));
      d.classList.add('seleccionado'); definicionSeleccionadaIndex = idx;
    });
    ld.appendChild(d);
  });

  actualizarVisualR1();
}

function aplicarColorPareja(palabra, defOrigIndex) {
  const color = colores[defOrigIndex % colores.length];
  const palabraDiv = [...document.querySelectorAll('#listaPalabras .item')].find(el=>el.dataset.palabra===palabra);
  if (palabraDiv) { palabraDiv.style.background=color; palabraDiv.style.color='#fff'; palabraDiv.classList.add('palabra-asignada'); }
  const defDivs = [...document.querySelectorAll('#listaDefiniciones .item')];
  const defDiv = defDivs.find(d => parseInt(d.dataset.defOrigIndex,10) === defOrigIndex);
  if (defDiv) { defDiv.style.background=color; defDiv.style.color='#fff'; }
}

function desasignarPalabra(palabra) {
  const defOrigIndex = asignaciones[palabra];
  if (defOrigIndex===undefined) return;
  delete asignaciones[palabra]; delete defIndexToPalabra[defOrigIndex];
  const palabraDiv = [...document.querySelectorAll('#listaPalabras .item')].find(el=>el.dataset.palabra===palabra);
  if (palabraDiv) { palabraDiv.style.background=''; palabraDiv.style.color=''; palabraDiv.classList.remove('palabra-asignada'); }
  const defDivs = [...document.querySelectorAll('#listaDefiniciones .item')];
  const defDiv = defDivs.find(d => parseInt(d.dataset.defOrigIndex,10) === defOrigIndex);
  if (defDiv) { defDiv.classList.remove('disabled'); defDiv.style.background=''; defDiv.style.color=''; }
  definicionSeleccionadaIndex=null; document.querySelectorAll('#listaDefiniciones .item').forEach(el=>el.classList.remove('seleccionado'));
}
function limpiarSeleccionDefinicion(){ definicionSeleccionadaIndex=null; document.querySelectorAll('#listaDefiniciones .item').forEach(el=>el.classList.remove('seleccionado')); }
function actualizarVisualR1(){ document.querySelectorAll('#listaPalabras .item').forEach(div=>{ const palabra=div.dataset.palabra; if (asignaciones[palabra]!==undefined){ const idx=asignaciones[palabra]; const color=colores[idx%colores.length]; div.style.background=color; div.style.color='#fff'; } else { div.style.background=''; div.style.color=''; }}); document.querySelectorAll('#listaDefiniciones .item').forEach(div=>{ const orig=parseInt(div.dataset.defOrigIndex,10); if (defIndexToPalabra[orig]!==undefined){ div.classList.add('disabled'); const color=colores[orig%colores.length]; div.style.background=color; div.style.color='#fff'; } else { div.classList.remove('disabled'); div.style.background=''; div.style.color=''; }}); }
function comprobarReto1(){ for (let p of palabrasDesordenadas){ if (asignaciones[p]===undefined){ alert('Faltan definiciones por asignar. Completa todas las palabras.'); return; }} let todasCorrectas=true; for (let p of palabrasDesordenadas){ const idxOrig = palabrasOriginal.indexOf(p); const asignIdx = asignaciones[p]; if (asignIdx !== idxOrig){ todasCorrectas=false; break; }} if (todasCorrectas){ document.getElementById('pantallaReto1').style.display='none'; document.getElementById('pantallaPremio1').style.display='block'; } else { alert('❌ Hay respuestas incorrectas, revisa nuevamente.'); } }

/* -------------- Navegación 1->2 -------------- */
function continuarAReto2() {
  document.getElementById('pantallaPremio1').style.display = 'none';
  document.getElementById('pantallaReto2').style.display = 'block';
  iniciarReto2();
}

/* -------------- Reto 2 (4 rondas) -------------- */
let r2_rounds=[]; let r2_current=0; let r2_score=0; const R2_TOTAL=4;
function prepararRondasR2(){
  const insegurasMez = mezclar(actividadesInseguras);
  r2_rounds = [];
  for (let i=0;i<R2_TOTAL;i++){
    const correcta = actividadesSeguras[i % actividadesSeguras.length];
    const distractores = insegurasMez.slice(i*3, i*3+3);
    if (distractores.length<3){ const extra = mezclar(actividadesInseguras).slice(0,3-distractores.length); distractores.push(...extra); }
    const opciones = mezclar([correcta, ...distractores]);
    r2_rounds.push({ correct: correcta, options: opciones });
  }
}
function iniciarReto2(){ prepararRondasR2(); r2_current=0; r2_score=0; mostrarR2Round(); }
function mostrarR2Round(){ const container = document.getElementById('r2-cards'); document.getElementById('r2-round').innerText=(r2_current+1); document.getElementById('r2-score').innerText=r2_score; container.innerHTML=''; const roundObj=r2_rounds[r2_current]; roundObj.options.forEach(opt=>{ const card=document.createElement('div'); card.className='r2-card'; card.innerHTML=`<strong>${opt}</strong><p style="margin-top:8px;font-size:13px;color:#333">¿Es segura para niños con epilepsia en contexto terapéutico?</p>`; card.addEventListener('click', ()=> seleccionarOpcionR2(card,opt)); container.appendChild(card); }); }
function seleccionarOpcionR2(cardEl, opcion){ const roundObj=r2_rounds[r2_current]; const esCorrecta = opcion===roundObj.correct; if (esCorrecta){ cardEl.classList.add('correct'); r2_score++; document.getElementById('r2-score').innerText=r2_score; } else { cardEl.classList.add('incorrect'); } document.querySelectorAll('.r2-card').forEach(c=>c.style.pointerEvents='none'); setTimeout(()=>{ r2_current++; if (r2_current<R2_TOTAL) mostrarR2Round(); else finalizarReto2(); },900); }
function finalizarReto2(){ if (r2_score===R2_TOTAL){ document.getElementById('pantallaReto2').style.display='none'; document.getElementById('pantallaPremio2').style.display='block'; } else { alert("❌ Necesitas acertar las 4 actividades seguras para avanzar al siguiente reto.\n\nVuelve a intentarlo."); iniciarReto2(); } }
function reiniciarReto2(){ iniciarReto2(); }

/* -------------- Navegación 2->3 -------------- */
function continuarAReto3(){ document.getElementById('pantallaPremio2').style.display='none'; document.getElementById('pantallaReto3').style.display='block'; iniciarReto3Setup(); }

/* -------------- Reto 3 (ordenar) -------------- */
let r3CurrentOrder=[];
function iniciarReto3Setup(){ const c=document.getElementById('r3-lista'); c.innerHTML=''; r3CurrentOrder = mezclar(r3CorrectSequence.slice()); renderR3List(); }
function renderR3List(){ const c=document.getElementById('r3-lista'); c.innerHTML=''; r3CurrentOrder.forEach((step,idx)=>{ const d=document.createElement('div'); d.className='r3-item'; d.draggable=true; d.dataset.index=idx; d.textContent=step; d.addEventListener('dragstart',(e)=>{ e.dataTransfer.setData('text/plain', idx.toString()); d.classList.add('dragging'); }); d.addEventListener('dragend',()=>d.classList.remove('dragging')); d.addEventListener('dragover',(e)=>e.preventDefault()); d.addEventListener('drop',(e)=>{ e.preventDefault(); const draggedIndex=parseInt(e.dataTransfer.getData('text/plain'),10); const targetIndex=parseInt(d.dataset.index,10); if (isNaN(draggedIndex)||isNaN(targetIndex)||draggedIndex===targetIndex) return; swapR3Items(draggedIndex,targetIndex); renderR3List(); }); c.appendChild(d); }); }
function swapR3Items(i,j){ const t=r3CurrentOrder[i]; r3CurrentOrder[i]=r3CurrentOrder[j]; r3CurrentOrder[j]=t; }
function comprobarReto3(){ let ok=true; for (let i=0;i<r3CorrectSequence.length;i++){ if (r3CurrentOrder[i]!==r3CorrectSequence[i]){ ok=false; break; } } if (ok){ document.getElementById('pantallaReto3').style.display='none'; document.getElementById('pantallaPremio3').style.display='block'; } else { alert('❌ La secuencia no es correcta. Reordena los pasos y vuelve a intentarlo.'); r3CurrentOrder = mezclar(r3CorrectSequence.slice()); renderR3List(); } }

/* -------------- Navegación 3->4 -------------- */
function continuarAReto4(){ document.getElementById('pantallaPremio3').style.display='none'; document.getElementById('pantallaReto4').style.display='block'; prepararReto4(); }

/* -------------- Reto 4 (clasifica) -------------- */
let r4State={};
function prepararReto4(){ r4State={}; const pool=document.getElementById('r4-pool'); const dropReg=document.getElementById('drop-regulador'); const dropAct=document.getElementById('drop-activador'); pool.innerHTML=''; dropReg.innerHTML=''; dropAct.innerHTML=''; const tarjetas = mezclar(r4Tarjetas.slice()); tarjetas.forEach(t=>{ r4State[t.text]='pool'; const card=document.createElement('div'); card.className='r4-tarjeta'; card.draggable=true; card.textContent=t.text; card.dataset.text=t.text; card.addEventListener('dragstart',(e)=>{ e.dataTransfer.setData('text/plain', t.text); card.classList.add('dragging'); }); card.addEventListener('dragend',()=>card.classList.remove('dragging')); pool.appendChild(card); }); const dropZones=[document.getElementById('drop-regulador'), document.getElementById('drop-activador')]; dropZones.forEach(zone=>{ zone.addEventListener('dragover',(e)=>e.preventDefault()); zone.addEventListener('drop',(e)=>{ e.preventDefault(); const text=e.dataTransfer.getData('text/plain'); if (!text) return; colocarTarjetaEnZona(text, zone.id === 'drop-regulador' ? 'regulador' : 'activador'); }); }); document.getElementById('r4-pool').addEventListener('dragover', e=>e.preventDefault()); document.getElementById('r4-pool').addEventListener('drop', e=>{ e.preventDefault(); const text=e.dataTransfer.getData('text/plain'); if (!text) return; colocarTarjetaEnZona(text, 'pool'); }); }
function colocarTarjetaEnZona(text,zona){ const el=document.querySelector(`[data-text="${CSS.escape(text)}"]`); if (!el) return; if (zona==='pool'){ document.getElementById('r4-pool').appendChild(el); r4State[text]='pool'; } else if (zona==='regulador'){ document.getElementById('drop-regulador').appendChild(el); r4State[text]='regulador'; } else if (zona==='activador'){ document.getElementById('drop-activador').appendChild(el); r4State[text]='activador'; } el.classList.remove('r4-correct'); el.classList.remove('r4-incorrect'); }
function comprobarReto4(){ for (const t of r4Tarjetas){ if (!r4State[t.text] || r4State[t.text]==='pool'){ alert('Debes colocar todas las tarjetas en alguna columna antes de comprobar.'); return; } } let todasCorrectas=true; r4Tarjetas.forEach(t=>{ const placed=r4State[t.text]; const el=document.querySelector(`[data-text="${CSS.escape(t.text)}"]`); if (!el) return; if (placed===t.correct){ el.classList.add('r4-correct'); } else { el.classList.add('r4-incorrect'); todasCorrectas=false; } }); if (todasCorrectas){ document.getElementById('pantallaReto4').style.display='none'; document.getElementById('pantallaPremio4').style.display='block'; } else { alert('❌ Hay tarjetas colocadas incorrectamente. Revisa y vuelve a intentarlo.'); } }
function reiniciarReto4(){ prepararReto4(); }

/* -------------- Navegación 4->5 -------------- */
function continuarAReto5(){ document.getElementById('pantallaPremio4').style.display='none'; document.getElementById('pantallaReto5').style.display='block'; iniciarReto5(); }

/* -------------- Reto 5 (Memory) -------------- */
const memoryPairs = [
  { key: "Motricidad Gruesa", val: "Movimientos amplios que dan fuerza y estabilidad." },
  { key: "Motricidad Fina", val: "Acciones pequeñas que requieren precisión con manos y dedos." },
  { key: "Equilibrio", val: "Capacidad para mantener estabilidad al moverse." },
  { key: "Coordinación Bilateral", val: "Usar ambas manos o lados del cuerpo al mismo tiempo." },
  { key: "Planificación Motora", val: "Imaginar y organizar un movimiento antes de hacerlo." },
  { key: "Regulación Sensorial", val: "Ajustar el cuerpo para sentirse cómodo y seguro." },
  { key: "Juego", val: "Acción divertida que ayuda a aprender y participar." },
  { key: "Autonomía", val: "Hacer actividades por sí mismo de manera independiente." }
];

let memDeck = [];
let memFlipped = [];
let memFound = 0;
let memAttempts = 0;

function iniciarReto5() {
  memDeck = [];
  memoryPairs.forEach((p, i) => {
    memDeck.push({ id: `${i}-k`, text: p.key, pairId: i, type: 'key', matched: false });
    memDeck.push({ id: `${i}-v`, text: p.val, pairId: i, type: 'val', matched: false });
  });
  memDeck = mezclar(memDeck);
  memFound = 0; memAttempts = 0; memFlipped = [];
  renderMemoryGrid();
  updateMemoryInfo();
}

function renderMemoryGrid() {
  const grid = document.getElementById('memory-grid');
  grid.innerHTML = '';
  memDeck.forEach((card, idx) => {
    const d = document.createElement('div');
    d.className = 'memory-card';
    if (card.matched) d.classList.add('matched');
    d.dataset.idx = idx;
    d.textContent = card.matched ? card.text : '';
    d.addEventListener('click', () => onMemoryClick(idx));
    grid.appendChild(d);
  });
}

function onMemoryClick(idx) {
  const card = memDeck[idx];
  if (card.matched) return;
  if (memFlipped.includes(idx)) return;
  memFlipped.push(idx);
  renderMemoryFlip();
  if (memFlipped.length === 2) {
    memAttempts++;
    updateMemoryInfo();
    const [aIdx, bIdx] = memFlipped;
    const a = memDeck[aIdx], b = memDeck[bIdx];
    if (a.pairId === b.pairId && a.type !== b.type) {
      memDeck[aIdx].matched = true;
      memDeck[bIdx].matched = true;
      memFound++;
      setTimeout(() => {
        memFlipped = [];
        renderMemoryGrid();
        updateMemoryInfo();
        if (memFound === memoryPairs.length) {
          setTimeout(() => {
            showPremio5();
          }, 600);
        }
      }, 600);
    } else {
      setTimeout(() => {
        memFlipped = [];
        renderMemoryGrid();
      }, 800);
    }
  }
}

function renderMemoryFlip() {
  const grid = document.getElementById('memory-grid');
  grid.innerHTML = '';
  memDeck.forEach((card, idx) => {
    const d = document.createElement('div');
    d.className = 'memory-card';
    if (card.matched) d.classList.add('matched');
    d.dataset.idx = idx;
    if (card.matched) {
      d.textContent = card.text;
    } else if (memFlipped.includes(idx)) {
      d.classList.add('flipped');
      d.textContent = card.text;
    } else {
      d.textContent = '';
    }
    d.addEventListener('click', () => onMemoryClick(idx));
    grid.appendChild(d);
  });
}

function updateMemoryInfo() {
  document.getElementById('mem-found').innerText = memFound;
  document.getElementById('mem-attempts').innerText = memAttempts;
}

function reiniciarReto5() {
  iniciarReto5();
}

function showPremio5() {
  document.getElementById('pantallaReto5').style.display = 'none';
  document.getElementById('pantallaPremio5').style.display = 'block';
}

/* -------------- Navegación 5->6 -------------- */
function continuarAReto6() {
  document.getElementById('pantallaPremio5').style.display = 'none';
  iniciarReto6();
}

/* -------------- Reto 6 (Rompecódigo - elegir palabra correcta) -------------- */
const r6OpcionesBase = [
  "Regulación",
  "Fuerza",
  "Autonomía",
  "Coordinación",
  "Juego"
];
let r6Seleccion = null;
const R6_RESPUESTA_CORRECTA = "Autonomía";

function iniciarReto6() {
  hideAllScreens();
  document.getElementById('pantallaReto6').style.display = 'block';
  prepararReto6();
}

function prepararReto6() {
  r6Seleccion = null;
  const cont = document.getElementById('r6-opciones');
  cont.innerHTML = '';
  const opciones = mezclar(r6OpcionesBase);
  opciones.forEach(opt => {
    const btn = document.createElement('div');
    btn.className = 'r6-option';
    btn.textContent = opt;
    btn.dataset.value = opt;
    btn.addEventListener('click', () => {
      document.querySelectorAll('.r6-option').forEach(el => el.classList.remove('selected'));
      btn.classList.add('selected');
      r6Seleccion = opt;
      document.getElementById('r6-comprobar').disabled = false;
    });
    cont.appendChild(btn);
  });
  document.getElementById('r6-comprobar').disabled = true;
}

function reiniciarReto6() {
  prepararReto6();
}

function comprobarReto6() {
  if (!r6Seleccion) {
    alert('Selecciona primero una opción.');
    return;
  }
  const todasOpciones = document.querySelectorAll('.r6-option');
  todasOpciones.forEach(el => {
    const val = el.dataset.value;
    el.classList.remove('correct','incorrect','selected');
    if (val === R6_RESPUESTA_CORRECTA) {
      el.classList.add('correct');
    } else if (val === r6Seleccion) {
      if (r6Seleccion !== R6_RESPUESTA_CORRECTA) el.classList.add('incorrect');
    }
  });
  if (r6Seleccion === R6_RESPUESTA_CORRECTA) {
    setTimeout(() => {
      const el = document.getElementById('pantallaReto6');
      if (el) el.style.display = 'none';
      console.log('Reto 6 superado: respuesta correcta.');
      continuarAPantallaFinal();
    }, 700);
  } else {
    alert('Respuesta incorrecta. Revisa las pistas y vuelve a intentarlo.');
  }
}

/* ===================== PANTALLA FINAL ===================== */
function continuarAPantallaFinal() {
  hideAllScreens();
  document.getElementById("pantallaFinal").style.display = "block";
}

/* ===================== DIPLOMA (descarga + imprimir) ===================== */
function mostrarDiploma() {
  hideAllScreens();
  document.getElementById('pantallaDiploma').style.display = 'block';
  // focus on input for convenience
  setTimeout(()=>{ const el = document.getElementById('diplomaName'); if(el) el.focus(); },200);
}

function descargarDiploma() {
  const name = document.getElementById('diplomaName').value.trim() || 'Nombre no ingresado';
  // personalizamos el texto del diploma (si quieres más personalización, se puede)
  const area = document.getElementById('diplomaArea');
  // show a small "guardando" visual (optionally)
  html2canvas(area, {scale: 2, useCORS: true}).then(canvas => {
    const link = document.createElement('a');
    link.download = `Diploma_${name.replace(/\s+/g,'_')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }).catch(err => {
    console.error(err);
    alert('Ocurrió un error al generar el diploma. Revisa la consola.');
  });
}

function imprimirDiploma() {
  const area = document.getElementById('diplomaArea');
  html2canvas(area, {scale: 2, useCORS: true}).then(canvas => {
    const dataUrl = canvas.toDataURL();
    const win = window.open('');
    win.document.write(`<img src="${dataUrl}" style="width:100%;max-width:900px">`);
    win.document.close();
    // give the new window a moment to render, then call print
    setTimeout(()=>{ win.print(); }, 500);
  }).catch(err => {
    console.error(err);
    alert('No se pudo abrir la vista de impresión.');
  });
}

/* ===================== CREDITOS ===================== */
function mostrarCreditos() {
  hideAllScreens();
  document.getElementById('pantallaCreditos').style.display = 'block';
}

/* -------------- Utiles: navegación y ocultar -------------- */
function volverInicio() {
  hideAllScreens();
  document.getElementById('pantallaInicio').style.display = 'block';
}

function hideAllScreens() {
  const ids = ['pantallaInicio','pantallaReto1','pantallaPremio1','pantallaReto2','pantallaPremio2','pantallaReto3','pantallaPremio3','pantallaReto4','pantallaPremio4','pantallaReto5','pantallaPremio5','pantallaReto6','pantallaFinal','pantallaDiploma','pantallaCreditos'];
  ids.forEach(id => { const el = document.getElementById(id); if (el) el.style.display = 'none'; });
}

/* Inicialización: mostrar inicio */
document.addEventListener('DOMContentLoaded', ()=> {
  volverInicio();
});
