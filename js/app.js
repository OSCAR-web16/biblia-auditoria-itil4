const norm = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const esc = s => s.replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
const $ = id => document.getElementById(id);

// texto de búsqueda de cada ficha (sin tildes ni mayúsculas)
FICHAS.forEach(f => {
  f.ref = f.norma.replace(/^ISO\/IEC 20000-1:2018 — /, "").replace(/^ITIL 4 — /, "");
  f.nTitulo = norm([f.titulo, f.claves.join(" "), f.alias, f.falla].join(" "));
  f.nNorma = norm(f.norma);
  f.nTodo = norm([f.titulo, f.norma, f.objetivo, f.evidencia.join(" "), f.prueba, f.riesgo,
                  f.claves.join(" "), f.alias, f.falla, f.consejo].join(" "));
});

// vocabulario para el "¿quisiste decir…?"
const VOCAB = new Set();
FICHAS.forEach(f => f.nTodo.split(/[^a-z0-9.]+/).forEach(w => { if (w.length >= 4) VOCAB.add(w); }));

const estado = { q: "", marco: "", clave: "" };
let modo = "reposo";

/* ------------------------- asistente ------------------------- */
let turno = 0;
function decir(html) {
  turno++;
  $("dialogo").innerHTML = html;
  const g = $("globo");
  g.classList.remove("pop"); void g.offsetWidth; g.classList.add("pop");
}
function teclear(texto) {
  const mio = ++turno, el = $("dialogo");
  el.textContent = "";
  let i = 0;
  (function paso() {
    if (mio !== turno) return;
    el.textContent = texto.slice(0, ++i);
    if (i < texto.length) setTimeout(paso, 16);
  })();
}
const SALUDO = "¡Hola! Soy Audi, tu asistente experto en ITIL 4 e ISO/IEC 20000-1. Pregúntame por un control, un numeral o una falla y te cuento qué revisar, qué puede pasar si falla y cómo auditarlo.";
const REPOSO = "Aquí sigo. Escríbeme tu pregunta o toca una de las palabras que flotan y te explico.";

function resumen(f) {
  return `<div class="mini">
    <p><span class="tag falla">Si falla</span>${esc(f.falla)}</p>
    <p><span class="tag riesgo">Consecuencia</span>${esc(f.riesgo)}</p>
    <p><span class="tag consejo">Mi consejo</span>${esc(f.consejo)}</p>
  </div>`;
}

/* ------------------------- búsqueda ------------------------- */
function dist(a, b) {
  const m = a.length, n = b.length;
  if (Math.abs(m - n) > 2) return 3;
  const d = Array.from({length: m + 1}, (_, i) => [i]);
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++)
      d[i][j] = Math.min(d[i-1][j] + 1, d[i][j-1] + 1, d[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1));
  return d[m][n];
}

function sugerirTexto(q) {
  const terminos = norm(q).split(/\s+/).filter(Boolean);
  let cambio = false;
  const nuevos = terminos.map(t => {
    if (FICHAS.some(f => f.nTodo.includes(t))) return t;
    let mejor = t, md = 3;
    VOCAB.forEach(w => { const d = dist(t, w); if (d < md) { md = d; mejor = w; } });
    if (mejor !== t) cambio = true;
    return mejor;
  });
  return cambio ? nuevos.join(" ") : "";
}

const hayBusqueda = () => estado.q.trim() !== "" || estado.clave !== "";

function filtrar() {
  if (!hayBusqueda()) return [];
  const terminos = norm(estado.q).split(/\s+/).filter(Boolean);
  let lista = FICHAS.filter(f => {
    if (estado.marco && f.marco !== estado.marco) return false;
    if (estado.clave && !f.claves.includes(estado.clave)) return false;
    return terminos.every(t => f.nTodo.includes(t));
  });
  if (terminos.length) {
    const puntaje = f => terminos.reduce((s, t) => s + (f.nTitulo.includes(t) ? 5 : 0) + (f.nNorma.includes(t) ? 3 : 1), 0);
    lista = lista.map(f => [puntaje(f), f]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
  }
  return lista;
}

/* ------------------------- tarjetas ------------------------- */
function tarjeta(f, abierta) {
  const clase = f.marco === "ITIL 4" ? "itil" : "iso";
  return `<article class="ficha ${clase}${abierta ? " abierta" : ""}">
    <div class="cab"><span class="marco">${esc(f.marco)}</span><span class="ref">${esc(f.ref)}</span></div>
    <h3>${esc(f.titulo)}</h3>
    <div class="preview">
      <p class="linea"><span class="tag falla">Si falla</span>${esc(f.falla)}</p>
      <p class="linea"><span class="tag riesgo">Consecuencia</span>${esc(f.riesgo)}</p>
    </div>
    <div class="detalle">
      <div class="campo f-falla"><span class="tag">Falla típica</span><p>${esc(f.falla)}</p></div>
      <div class="campo f-norma"><span class="tag">Norma / Numeral</span><p>${esc(f.norma)}</p></div>
      <div class="campo f-objetivo"><span class="tag">Objetivo de control</span><p>${esc(f.objetivo)}</p></div>
      <div class="campo f-evidencia"><span class="tag">Evidencia esperada</span><ul>${f.evidencia.map(e => `<li>${esc(e)}</li>`).join("")}</ul></div>
      <div class="campo f-prueba"><span class="tag">Prueba / Técnica</span><p>${esc(f.prueba)}</p></div>
      <div class="campo f-riesgo"><span class="tag">Riesgo asociado</span><p>${esc(f.riesgo)}</p></div>
      <div class="campo f-consejo"><span class="tag consejo">Consejo del experto</span><p>${esc(f.consejo)}</p></div>
    </div>
    <div class="pie">
      <button class="abrir" type="button">${abierta ? "Ocultar ficha" : "Ver ficha completa"}</button>
      <span class="etq">${f.claves.map(c => `<button type="button" data-clave="${esc(c)}">${esc(c)}</button>`).join("")}</span>
    </div>
  </article>`;
}

function pintar() {
  const activo = hayBusqueda();
  if (!activo) {
    $("estado").innerHTML = "";
    $("resultados").innerHTML = `<div class="reposo">Las fichas están ocultas. Pregúntame algo o toca una palabra flotante y te las muestro.</div>`;
    if (modo !== "reposo") decir(REPOSO);
    modo = "reposo";
    return;
  }

  const lista = filtrar();
  $("estado").innerHTML = `<span>${lista.length === 1 ? "1 ficha" : lista.length + " fichas"}</span>` +
    (estado.clave ? `<span class="filtro-activo">Palabra clave: <strong>${esc(estado.clave)}</strong> <button id="quitar" title="Quitar filtro" type="button">×</button></span>` : "");

  if (lista.length) {
    const tema = estado.clave ? `«${esc(estado.clave)}»` : `«${esc(estado.q.trim())}»`;
    decir(`<p>${estado.clave ? "Hablemos de" : "Sobre"} <strong>${tema}</strong> encontré <strong>${lista.length}</strong> ${lista.length === 1 ? "ficha" : "fichas"}. Empiezo por <strong>${esc(lista[0].titulo)}</strong>, ${esc(lista[0].ref)}:</p>${resumen(lista[0])}`);
    $("resultados").innerHTML = lista.map(f => tarjeta(f, lista.length <= 2)).join("");
    modo = "resultados";
  } else {
    const idea = estado.q ? sugerirTexto(estado.q) : "";
    decir(`<p>Mmm, con «${esc(estado.q.trim())}» no encontré nada.${idea ? ` ¿Quisiste decir <strong>${esc(idea)}</strong>?` : ""} Prueba con una palabra más corta, un numeral o una sigla.</p>`);
    $("resultados").innerHTML = `<div class="vacio">
      <strong>Sin resultados.</strong>
      ${idea ? `<p>¿Quisiste decir <a data-buscar="${esc(idea)}">${esc(idea)}</a>?</p>` : ""}
      <p>También puedes tocar una palabra flotante o ver todas las palabras clave.</p>
    </div>`;
    modo = "vacio";
  }
}

function buscarTexto(t) {
  estado.q = t; estado.clave = "";
  $("q").value = t;
  $("sugerencias").style.display = "none";
  pintar();
}
function elegirClave(c) {
  estado.clave = c; estado.q = ""; $("q").value = "";
  $("sugerencias").style.display = "none";
  pintar();
  $("estado").scrollIntoView({behavior: "smooth", block: "start"});
}

/* ------------------------- palabras flotantes ------------------------- */
const barajar = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const orden = barajar(CLAVES);
let pos = 0, pausa = false;
const slots = [];
for (let i = 0; i < 4; i++) {
  const b = document.createElement("button");
  b.type = "button";
  $("flotantes").appendChild(b);
  slots.push(b);
}
function rotar(primera) {
  slots.forEach((s, i) => {
    const k = (pos + i) % orden.length, color = "c" + ((pos + i) % 5);
    const poner = () => { s.textContent = orden[k]; s.dataset.clave = orden[k]; s.className = "flota " + color; };
    if (primera) { poner(); return; }
    setTimeout(() => s.classList.add("oculta"), i * 120);
    setTimeout(poner, 450 + i * 120);
  });
  pos = (pos + 4) % orden.length;
}
rotar(true);
setInterval(() => { if (!pausa && !document.hidden) rotar(false); }, 4800);
$("flotantes").addEventListener("mouseenter", () => pausa = true);
$("flotantes").addEventListener("mouseleave", () => pausa = false);

// panel con todas las palabras clave
$("total").textContent = CLAVES.length;
$("panelTodas").innerHTML = CLAVES.map((c, i) => `<button type="button" class="c${i % 5}" data-clave="${esc(c)}">${esc(c)}</button>`).join("");
$("verTodas").addEventListener("click", () => {
  const p = $("panelTodas");
  p.hidden = !p.hidden;
  $("verTodas").setAttribute("aria-expanded", String(!p.hidden));
});

/* ------------------------- eventos ------------------------- */
document.addEventListener("click", e => {
  const t = e.target.closest("button, a");
  if (!t) return;
  if (t.dataset.clave) elegirClave(t.dataset.clave === estado.clave ? "" : t.dataset.clave);
  else if (t.id === "quitar") { estado.clave = ""; pintar(); }
  else if (t.dataset.buscar) buscarTexto(t.dataset.buscar);
  else if (t.classList.contains("abrir")) {
    const art = t.closest(".ficha");
    const abierta = art.classList.toggle("abierta");
    t.textContent = abierta ? "Ocultar ficha" : "Ver ficha completa";
  }
});

$("marcos").addEventListener("click", e => {
  if (e.target.dataset.m === undefined) return;
  estado.marco = e.target.dataset.m;
  document.querySelectorAll("#marcos button").forEach(b => b.classList.toggle("on", b === e.target));
  pintar();
});

$("q").addEventListener("input", e => {
  estado.q = e.target.value;
  if (estado.q) estado.clave = "";
  pintar();
  const n = norm(estado.q.trim()), caja = $("sugerencias");
  if (n.length >= 2) {
    const sug = CLAVES.filter(c => norm(c).includes(n)).slice(0, 6);
    caja.innerHTML = sug.map(c => `<button type="button" data-sug="${esc(c)}">${esc(c)}</button>`).join("");
    caja.style.display = sug.length ? "block" : "none";
  } else caja.style.display = "none";
});
$("sugerencias").addEventListener("mousedown", e => {
  const b = e.target.closest("button");
  if (b && b.dataset.sug) { e.preventDefault(); elegirClave(b.dataset.sug); }
});
$("q").addEventListener("blur", () => setTimeout(() => $("sugerencias").style.display = "none", 150));
$("preguntar").addEventListener("click", () => { pintar(); $("estado").scrollIntoView({behavior: "smooth", block: "start"}); });
$("q").addEventListener("keydown", e => { if (e.key === "Enter") { $("sugerencias").style.display = "none"; pintar(); } });

document.addEventListener("keydown", e => {
  if (e.key === "/" && document.activeElement !== $("q")) { e.preventDefault(); $("q").focus(); }
  if (e.key === "Escape") { $("q").value = ""; estado.q = ""; estado.clave = ""; $("sugerencias").style.display = "none"; pintar(); }
});

/* ------------------------- inicio ------------------------- */
$("resultados").innerHTML = `<div class="reposo">Las fichas están ocultas. Pregúntame algo o toca una palabra flotante y te las muestro.</div>`;
teclear(SALUDO);
