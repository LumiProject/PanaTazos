const $ = (s) => document.querySelector(s);
const img = (id) => `assets/chicas/${id}.png`;
const color = (id) => `var(--${id})`;
const els = DATOS.elementos;

document.querySelectorAll("[data-link]").forEach((a) => {
  a.href = DATOS.enlaces[a.dataset.link];
  a.target = "_blank";
  a.rel = "noopener";
});
$("#estado-bot").textContent = DATOS.estadoBot;

// Miembros en línea del servidor de soporte (si falla, no se muestra nada)
fetch(`https://discord.com/api/v10/invites/${DATOS.codigoInvitacion}?with_counts=true`)
  .then((r) => (r.ok ? r.json() : Promise.reject()))
  .then((d) => {
    if (d.approximate_member_count)
      $("#server").textContent = `Soporte: ${d.approximate_presence_count} en línea · ${d.approximate_member_count} miembros`;
  })
  .catch(() => {});

$("#etapas").innerHTML = DATOS.etapas.map((e, i) => `
  <li style="--c:${color(els[i % 4].id)}">
    <span class="num mono">ETAPA ${i + 1}</span><h3>${e.titulo}</h3>
    <p>${e.regla}</p>${e.comando ? `<p><code>${e.comando}</code></p>` : ""}
  </li>`).join("");

// Elementos
$("#selector").innerHTML = els.map((e) =>
  `<button type="button" data-el="${e.id}" style="--c:${color(e.id)}">${e.nombre}</button>`).join("<span>›</span>");

function elegir(i) {
  const e = els[i], gana = els[(i + 1) % els.length], pierde = els[(i + els.length - 1) % els.length];
  document.documentElement.style.setProperty("--el", color(e.id));
  document.querySelectorAll("#selector button").forEach((b) => {
    b.setAttribute("aria-pressed", b.dataset.el === e.id);
    b.classList.toggle("gana", b.dataset.el === gana.id);
    b.classList.toggle("pierde", b.dataset.el === pierde.id);
  });
  ["#el-img", "#hero-chica", "#tazo-img"].forEach((s) => {
    const el = $(s);
    el.src = e.img || img(e.id);
  });
  $("#hero-chica").alt = `Mascota anime del elemento ${e.nombre}`;
  $("#tazo-nombre").textContent = e.nombre.toUpperCase();
  $("#el-nombre").textContent = e.nombre;
  $("#el-ventaja").textContent = `⚔️ Ventaja contra ${gana.nombre}: +20% de daño.`;
  $("#el-desventaja").textContent = `🛡️ Cuidado con ${pierde.nombre}: te hace +20% de daño.`;
}
document.querySelectorAll("#selector button").forEach((b, i) => (b.onclick = () => elegir(i)));
elegir(0);

// Tazo interactivo
const tazo = $("#tazo"), mesa = $(".mesa");
const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
tazo.onclick = () => tazo.classList.toggle("volteado");
if (!quieto) {
  mesa.onpointermove = (ev) => {
    const r = tazo.getBoundingClientRect();
    const tope = (v) => Math.max(-18, Math.min(18, v / 8));
    tazo.style.setProperty("--ry", `${tope(ev.clientX - r.left - r.width / 2)}deg`);
    tazo.style.setProperty("--rx", `${-tope(ev.clientY - r.top - r.height / 2)}deg`);
  };
  mesa.onpointerleave = () => { tazo.style.setProperty("--rx", "0deg"); tazo.style.setProperty("--ry", "0deg"); };
}

$("#pociones").innerHTML = DATOS.pociones.map((p) => `<tr><td>${p.nombre}</td><td class="mono">${p.efecto}</td></tr>`).join("");
$("#motor").innerHTML = DATOS.motor.map((m) => `<li>${m.nombre}<span>${m.estado}</span></li>`).join("");

// Visor de la guía (sin duplicar láminas)
let pagina = 0;
function verPagina() {
  const lamina = $("#lamina");
  const p = DATOS.guia[pagina];
  if (!p) return;

  const chicaSrc = p.img || img(p.chica);
  lamina.innerHTML = p.imagen
    ? `<img class="completa" src="${p.imagen}" alt="${p.titulo}" onerror="this.onerror=null;this.className='chica';this.src='${chicaSrc}';">`
    : `<img class="chica" src="${chicaSrc}" alt=""><div><h3>${p.titulo}</h3><p>${p.texto}</p></div>`;

  const imgs = lamina.querySelectorAll("img");
  if (imgs.length > 1) {
    imgs.forEach((el, idx) => { if (idx < imgs.length - 1) el.remove(); });
  }

  $("#pag").textContent = `${pagina + 1} / ${DATOS.guia.length}`;
  $("#ant").disabled = pagina === 0;
  $("#sig").disabled = pagina === DATOS.guia.length - 1;
}
$("#ant").onclick = () => { pagina--; verPagina(); };
$("#sig").onclick = () => { pagina++; verPagina(); };
verPagina();

// Catálogo (sin duplicar cartas ni imágenes)
const fEl = $("#f-el"), fRa = $("#f-ra");
fEl.innerHTML = `<option value="">Todos</option>` + els.map((e) => `<option value="${e.id}">${e.nombre}</option>`).join("");
fRa.innerHTML = `<option value="">Todas</option>` + DATOS.rarezas.map((r, i) => `<option value="${i}">${r}</option>`).join("");
function verCartas() {
  const album = $("#album");
  const vistas = new Set();
  const lista = DATOS.cartas.filter((c) => {
    const pasaFiltro = (!fEl.value || c.el === fEl.value) && (!fRa.value || c.rareza === Number(fRa.value));
    if (!pasaFiltro) return false;
    const clave = (c.imagen || `${c.nombre}-${c.el}`).trim().toLowerCase();
    if (vistas.has(clave)) return false;
    vistas.add(clave);
    return true;
  });
  album.innerHTML = lista.map((c) => {
    const src = c.imagen || img(c.el);
    return `
      <article class="carta" style="--c:${color(c.el)}">
        <img src="${src}" alt="${c.nombre}" loading="lazy" onerror="this.onerror=null;this.src='${img(c.el)}';">
        <h3>${c.nombre}</h3><p>${DATOS.rarezas[c.rareza]}</p>
        <p class="mono"><span>ATK ${c.atk}</span><span>DEF ${c.def}</span></p>
      </article>`;
  }).join("") || "<p>No hay cartas con ese filtro.</p>";
}
fEl.onchange = fRa.onchange = verCartas;
verCartas();
