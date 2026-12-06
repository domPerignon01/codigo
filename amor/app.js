/* ==================================================================
   Lógica (no hace falta tocar nada de aquí para abajo)
   ================================================================== */
const $  = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const params = new URLSearchParams(location.search);
const NAME = (params.get("para") || CONFIG.nombre).trim().slice(0, 30) || "Renata";
const APODOS = CONFIG.apodos && CONFIG.apodos.length ? CONFIG.apodos : [NAME];
const rnd = arr => arr[Math.floor(Math.random() * arr.length)];
const apodo = () => rnd(APODOS);

$$(".nombre").forEach(el => el.textContent = NAME);
$$(".apodo").forEach(el => el.textContent = apodo());
if(CONFIG.tuNombre) $("#tFrom").textContent = CONFIG.tuNombre;

const state = {
  city:null, cat:"todos", precio:null, mode:"swipe",
  place:null, faves:[], seen:[], date:null, time:"20:30", moment:"cena",
  extras:new Set(), vest:"lindo", hunger:1,
};

/* ---------- Gato ---------- */
const bubble = $("#bubble"), buddy = $("#buddyBtn");
let bubbleTimer;
function say(text, face){
  bubble.textContent = text;
  bubble.classList.add("show");
  if(face) buddy.textContent = face;
  buddy.classList.remove("wiggle"); void buddy.offsetWidth; buddy.classList.add("wiggle");
  clearTimeout(bubbleTimer);
  bubbleTimer = setTimeout(() => bubble.classList.remove("show"), 4200);
}
const BUDDY = [
  () => "miau 😼", () => "él está nervioso, se le nota 🙀", () => "yo solo estoy de adorno 😺",
  () => "dale, " + apodo() + ", que tengo hambre 😹", () => "te quiere harto, " + apodo() + " 😻",
];
buddy.addEventListener("click", () => say(rnd(BUDDY)()));

/* ---------- Corazones de fondo ---------- */
(function floaters(){
  const box = $("#floaters"), set = ["💗","💕","🤍","💞","✨"];
  function one(){
    const s = document.createElement("span");
    s.textContent = rnd(set);
    s.style.left = Math.random() * 100 + "vw";
    s.style.fontSize = (12 + Math.random() * 16) + "px";
    s.style.setProperty("--dx", (Math.random() * 80 - 40) + "px");
    s.style.setProperty("--r", (Math.random() * 90 - 45) + "deg");
    s.style.animationDuration = (9 + Math.random() * 8) + "s";
    box.appendChild(s);
    setTimeout(() => s.remove(), 18000);
  }
  for(let i = 0; i < 5; i++) setTimeout(one, i * 900);
  setInterval(one, 2200);
})();

/* ---------- Confeti ---------- */
function confetti(n = 50){
  const box = $("#confetti"), set = ["💘","💖","💕","✨","🌸","🤍","💗"];
  for(let i = 0; i < n; i++){
    const s = document.createElement("span");
    s.textContent = rnd(set);
    s.style.left = Math.random() * 100 + "vw";
    s.style.fontSize = (16 + Math.random() * 22) + "px";
    s.style.setProperty("--r", (Math.random() * 720 - 360) + "deg");
    s.style.animationDuration = (2.4 + Math.random() * 2.4) + "s";
    s.style.animationDelay = (Math.random() * .8) + "s";
    box.appendChild(s);
    setTimeout(() => s.remove(), 6000);
  }
}

/* ---------- Navegación ---------- */
const PROG = { "s-sobre":0, "s-pregunta":0, "s-ciudad":.2, "s-lugar":.4, "s-cuando":.6, "s-extras":.8, "s-pase":1 };
function go(id){
  $$(".screen").forEach(s => s.classList.toggle("active", s.id === id));
  const p = PROG[id] ?? 0;
  $("#top").classList.toggle("show", id !== "s-sobre" && id !== "s-pregunta");
  $("#progressFill").style.width = (p * 100) + "%";
  $("#progressHeart").style.left = (p * 100) + "%";
  window.scrollTo({ top:0, behavior:"smooth" });
}
$$("[data-go]").forEach(b => b.addEventListener("click", () => go(b.dataset.go)));

/* ==================================================================
   0 · Sobre
   ================================================================== */
const env = $("#envelope");
env.addEventListener("click", () => {
  if(env.classList.contains("open")) return;
  env.classList.add("open");
  say("llegó carta para ti 💌");
  setTimeout(() => { go("s-pregunta"); startRot(); }, 1300);
});
setTimeout(() => say("psst… ábrela 💌"), 1500);

/* Apodo que va cambiando en la pregunta */
let rotTimer;
function startRot(){
  const el = $("#rotApodo"); let i = 0;
  el.textContent = APODOS[0];
  rotTimer = setInterval(() => {
    el.classList.add("out");
    setTimeout(() => { i = (i + 1) % APODOS.length; el.textContent = APODOS[i]; el.classList.remove("out"); }, 300);
  }, 1800);
}

/* ==================================================================
   1 · Pregunta: el "No" que escapa
   ================================================================== */
const yesBtn = $("#yesBtn"), noBtn = $("#noBtn"), card = $(".letter"), tear = $("#tear"), askSub = $("#askSub");
const SUB_0 = "Tengo un plan. Solo falta tu sí.";
const STATES = [
  { l:"No", s:SUB_0, t:0 },
  { l:"nope",                 s:SUB_0, t:0,   c:"uy, casi 😼" },
  { l:"más rápido",           s:SUB_0, t:0,   c:() => "dile que sí, " + apodo() + " 😼" },
  { l:"sigo aquí",            s:"El “No” no está disponible por ahora.", t:38,  c:"¡rompiste la carta! 🙀" },
  { l:"pista: es el otro",    s:"El “No” no está disponible por ahora.", t:70,  c:() => apodo() + ", el botón grande 👀" },
  { l:"hay uno más grande",   s:"El “No” no está disponible por ahora.", t:96,  c:"este botón es más porfiado que tú 😹" },
  { l:"me canso yo antes",    s:"Puedes seguir intentando, yo espero ☕", t:122, c:() => "ya po, " + apodo() + " 😹" },
  { l:"…",                    s:"Puedes seguir intentando, yo espero ☕", t:150, c:"yo que tú, el botón grande 😼" },
  { l:"ya, en serio",         s:"Puedes seguir intentando, yo espero ☕", t:176, c:() => "última, " + apodo() + " 👀" },
  { l:"última oportunidad",   s:"Puedes seguir intentando, yo espero ☕", t:200, c:"…😼" },
];
(function buildTear(){
  const N = 40, pts = [], jag = () => 3 + Math.random() * 11;
  for(let i = 0; i <= N; i++) pts.push(`${i % 2 ? jag().toFixed(1) : 0}px ${(i / N * 100).toFixed(2)}%`);
  for(let i = N; i >= 0; i--) pts.push(`calc(100% - ${i % 2 ? 0 : jag().toFixed(1)}px) ${(i / N * 100).toFixed(2)}%`);
  tear.style.clipPath = `polygon(${pts.join(",")})`;
})();

let attempts = 0, floating = false, lastEsc = 0, ptr = { x:-999, y:-999 }, noDone = false;
addEventListener("pointermove", e => { ptr.x = e.clientX; ptr.y = e.clientY; }, { passive:true });
const overlaps = (x, y, w, h, r, pad) => x < r.right + pad && x + w > r.left - pad && y < r.bottom + pad && y + h > r.top - pad;
function moveNo(){
  const w = noBtn.offsetWidth, h = noBtn.offsetHeight, m = 14;
  const maxX = Math.max(m, innerWidth - w - m), maxY = Math.max(m, innerHeight - h - 100);
  const yesR = yesBtn.getBoundingClientRect(), budR = $(".buddy").getBoundingClientRect();
  let best = null;
  for(let i = 0; i < 40; i++){
    const x = m + Math.random() * (maxX - m), y = m + Math.random() * (maxY - m);
    if(overlaps(x, y, w, h, yesR, 18) || overlaps(x, y, w, h, budR, 10)) continue;
    if(Math.hypot(x + w / 2 - ptr.x, y + h / 2 - ptr.y) < 160) continue;
    best = { x, y }; break;
  }
  if(!best) best = { x: m + Math.random() * (maxX - m), y: m };
  noBtn.style.left = best.x + "px"; noBtn.style.top = best.y + "px";
}
function escapeNo(){
  if(noDone) return;
  const now = Date.now(); if(now - lastEsc < 280) return; lastEsc = now;
  attempts++;
  if(attempts >= STATES.length){ finishNo(); return; }
  const st = STATES[attempts];
  if(!floating){
    const r = noBtn.getBoundingClientRect();
    document.body.appendChild(noBtn);
    noBtn.classList.add("floating");
    noBtn.style.left = r.left + "px"; noBtn.style.top = r.top + "px";
    void noBtn.offsetWidth; floating = true;
  }
  noBtn.textContent = st.l;
  requestAnimationFrame(moveNo);
  askSub.textContent = st.s;
  tear.style.width = st.t + "px";
  yesBtn.style.setProperty("--grow", (1 + attempts * .045).toFixed(3));
  if(st.c) say(typeof st.c === "function" ? st.c() : st.c);
  card.classList.remove("shake"); void card.offsetWidth; card.classList.add("shake");
}
function finishNo(){
  noDone = true;
  noBtn.classList.add("gone"); setTimeout(() => noBtn.remove(), 400);
  tear.style.width = "0px";
  askSub.textContent = "Ya no hay botón de “No”.";
  yesBtn.style.setProperty("--grow", "1");
  const call = $("#callBtn");
  call.href = "tel:+" + CONFIG.telefono.replace(/\D/g, "");
  call.classList.add("show");
  say("rompiste el no, " + apodo() + " 😼");
}
noBtn.addEventListener("pointerenter", e => { if(e.pointerType === "mouse") escapeNo(); });
noBtn.addEventListener("pointerdown", e => { e.preventDefault(); escapeNo(); });
noBtn.addEventListener("click", e => { e.preventDefault(); escapeNo(); });
addEventListener("resize", () => { if(floating && !noDone) moveNo(); });

yesBtn.addEventListener("click", () => {
  if(floating && !noDone){ noBtn.classList.add("gone"); setTimeout(() => noBtn.remove(), 400); noDone = true; }
  clearInterval(rotTimer);
  confetti(60);
  say("¡sabía! 😻", "😻");
  setTimeout(() => go("s-ciudad"), 450);
});

/* ==================================================================
   2 · Ciudad
   ================================================================== */
const enCiudad = key => LOCALES.filter(l => l.c === key);
Object.entries(CIUDADES).forEach(([key, c]) => {
  const b = document.createElement("button");
  b.className = "city";
  b.innerHTML = `<span class="em"></span><span class="txt"><b></b><small></small></span><span class="count"></span>`;
  b.querySelector(".em").textContent = c.e;
  b.querySelector("b").textContent = c.nombre;
  b.querySelector("small").textContent = c.sub;
  b.querySelector(".count").textContent = enCiudad(key).length + " lugares";
  b.addEventListener("click", () => {
    if(state.city !== key){ state.place = null; state.faves = []; state.seen = []; state.cat = "todos"; state.precio = null; }
    state.city = key;
    openExplorer();
  });
  $("#cities").appendChild(b);
});

/* ==================================================================
   3 · Lugar: deslizar o lista
   ================================================================== */
const TINTS = { sushi:"#ffe1e6", pizza:"#ffe9d1", burger:"#fff1c9", cafe:"#efe2d6", bar:"#e9defc", mundo:"#dff3e4" };
const limpia = dir => (dir || "").replace(/\s*\([^)]*\)/g, "").trim();
const sinHorario = h => !h || (/por confirmar|^confirmar/i.test(h) && !/\d/.test(h));
const keyOf = p => p.c + "|" + p.n;
const norm = s => (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
function mapsUrl(p){
  const q = p.custom ? `${p.n}, ${CIUDADES[state.city].nombre}, Chile` : `${p.n}, ${limpia(p.dir)}, ${p.comuna || CIUDADES[state.city].nombre}, Chile`;
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
}

function openExplorer(){
  const c = CIUDADES[state.city];
  $("#cityPill").textContent = c.e + " " + c.nombre;
  renderChips(); renderView(); renderFaves(); updatePlaceNext();
  go("s-lugar");
  say(state.mode === "swipe" ? "desliza, " + apodo() + " 💘" : "elige el que más te tinque 😺");
}

function filtered(){
  let list = enCiudad(state.city);
  if(state.cat !== "todos") list = list.filter(l => l.k === state.cat);
  if(state.precio) list = list.filter(l => l.precio === state.precio);
  return list;
}

function renderChips(){
  const here = enCiudad(state.city);
  const cats = $("#catChips"); cats.innerHTML = "";
  const addChip = (box, label, on, fn) => {
    const b = document.createElement("button");
    b.className = "chip" + (on ? " on" : ""); b.textContent = label;
    b.addEventListener("click", fn); box.appendChild(b);
  };
  addChip(cats, "✨ Todos", state.cat === "todos", () => { state.cat = "todos"; state.precio = null; renderChips(); renderView(); });
  Object.entries(CATEGORIAS).forEach(([k, m]) => {
    const n = here.filter(l => l.k === k).length; if(!n) return;
    addChip(cats, m.e + " " + m.n, state.cat === k, () => { state.cat = k; state.precio = null; renderChips(); renderView(); });
  });
  const pr = $("#priceChips"); pr.innerHTML = "";
  const base = state.cat === "todos" ? here : here.filter(l => l.k === state.cat);
  const precios = [...new Set(base.map(l => l.precio))].sort((a, b) => a.length - b.length);
  if(precios.length > 1){
    addChip(pr, "Cualquier precio", !state.precio, () => { state.precio = null; renderChips(); renderView(); });
    precios.forEach(p => addChip(pr, p + " · " + PRECIOS[p], state.precio === p, () => { state.precio = p; renderChips(); renderView(); }));
  }
}

$$(".tab").forEach(t => t.addEventListener("click", () => {
  state.mode = t.dataset.mode;
  $$(".tab").forEach(x => x.classList.toggle("on", x === t));
  renderView(); updatePlaceNext();
  if(state.mode === "spin") say("¿y si decide el destino, " + apodo() + "? 🎲");
}));

function renderView(){
  $("#swipeView").hidden = state.mode !== "swipe";
  $("#listView").hidden = state.mode !== "list";
  $("#spinView").hidden = state.mode !== "spin";
  if(state.mode === "swipe") renderDeck(); else if(state.mode === "list") drawList(); else renderSpin();
}

/* ----- Deslizar ----- */
let deckList = [], swHist = [];
function renderDeck(){
  const deck = $("#deck");
  deckList = filtered().filter(p => !state.seen.includes(keyOf(p)));
  deck.innerHTML = "";
  if(!deckList.length){
    const e = document.createElement("div"); e.className = "deck-empty";
    e.innerHTML = `<div><p>Ya viste todos los de este filtro 🙈</p><button class="btn soft" id="deckReset">Verlos de nuevo</button></div>`;
    deck.appendChild(e);
    $("#deckReset").addEventListener("click", () => {
      const ks = filtered().map(keyOf);
      state.seen = state.seen.filter(k => !ks.includes(k)); renderDeck();
    });
    return;
  }
  // las 3 primeras, la de arriba al final del DOM
  deckList.slice(0, 3).reverse().forEach(p => deck.appendChild(swCard(p)));
  bindTop();
}
function swCard(p){
  const el = document.createElement("div");
  el.className = "sw-card";
  const m = CATEGORIAS[p.k];
  el.innerHTML = `
    <span class="stamp yes">ME TINCA</span><span class="stamp no">PASO</span>
    <span class="sw-price"></span>
    <div class="sw-art"></div>
    <h3></h3><div class="sw-tipo"></div>
    <div class="sw-line where"></div><div class="sw-line when"></div>
    <div class="sw-ideal"></div>`;
  el.querySelector(".sw-art").textContent = m.e;
  el.querySelector(".sw-art").style.background = TINTS[p.k];
  el.querySelector(".sw-price").textContent = p.precio;
  el.querySelector("h3").textContent = p.n;
  el.querySelector(".sw-tipo").textContent = p.tipo;
  el.querySelector(".where").textContent = "📍 " + limpia(p.dir) + (p.comuna && p.comuna !== CIUDADES[p.c].nombre ? " · " + p.comuna : "");
  const w = el.querySelector(".when");
  w.textContent = "🕒 " + (sinHorario(p.horario) ? "Horario por confirmar" : p.horario);
  if(sinHorario(p.horario)) w.classList.add("tbc");
  const ideal = el.querySelector(".sw-ideal");
  if(p.ideal) ideal.textContent = "💡 " + p.ideal; else ideal.remove();
  el._p = p;
  return el;
}
function topCard(){ const cs = $$("#deck .sw-card"); return cs[cs.length - 1]; }
function bindTop(){
  const el = topCard(); if(!el || el._bound) return; el._bound = true;
  let sx = 0, sy = 0, dx = 0, dy = 0, drag = false;
  el.addEventListener("pointerdown", e => { drag = true; sx = e.clientX; sy = e.clientY; dx = dy = 0; el.setPointerCapture(e.pointerId); el.classList.add("dragging"); });
  el.addEventListener("pointermove", e => {
    if(!drag) return;
    dx = e.clientX - sx; dy = e.clientY - sy;
    el.style.transform = `translate(${dx}px, ${dy * .3}px) rotate(${dx / 18}deg)`;
    el.querySelector(".stamp.yes").style.opacity = Math.max(0, Math.min(1, dx / 90));
    el.querySelector(".stamp.no").style.opacity = Math.max(0, Math.min(1, -dx / 90));
  });
  const end = () => {
    if(!drag) return; drag = false; el.classList.remove("dragging");
    if(dx > 100) decide(true); else if(dx < -100) decide(false);
    else { el.style.transform = ""; el.querySelectorAll(".stamp").forEach(s => s.style.opacity = 0); }
  };
  el.addEventListener("pointerup", end); el.addEventListener("pointercancel", end);
}
function decide(like){
  const el = topCard(); if(!el) return;
  const p = el._p;
  el.style.transform = `translate(${like ? 140 : -140}%, 30px) rotate(${like ? 24 : -24}deg)`;
  el.style.opacity = "0";
  el.querySelector(like ? ".stamp.yes" : ".stamp.no").style.opacity = 1;
  state.seen.push(keyOf(p)); swHist.push(keyOf(p));
  if(like){
    if(!state.faves.some(f => keyOf(f) === keyOf(p))) state.faves.push(p);
    renderFaves();
  } else say(rnd(["siguiente 👉", "ese no, anotado 📝", "uy, exigente 😼"]));
  setTimeout(() => { renderDeck(); if(like){ matchPlace = p; showMatch(p); } }, 260);
}
$("#swYes").addEventListener("click", () => decide(true));
$("#swNo").addEventListener("click", () => decide(false));
$("#swUndo").addEventListener("click", () => {
  const k = swHist.pop(); if(!k) return;
  state.seen = state.seen.filter(x => x !== k); renderDeck(); say("volvimos 🔙");
});

function showMatch(p, kicker){
  const m = CATEGORIAS[p.k];
  $("#matchKicker").textContent = kicker || "¡Match!";
  $("#matchEm").textContent = m.e;
  $("#matchName").textContent = p.n;
  $("#matchInfo").textContent = p.tipo + " · " + limpia(p.dir) + (p.precio ? " · " + p.precio : "");
  $("#match").hidden = false;
  say(kicker ? "el destino habló 🔮" : "¡match! 😻", "😻");
}
let matchPlace = null;
$("#matchGo").addEventListener("click", () => { $("#match").hidden = true; pick(matchPlace); toDate(); });
$("#matchMore").addEventListener("click", () => { $("#match").hidden = true; say("seguimos mirando 👀"); });

/* ----- Al azar: ruleta ----- */
let spinning = false;
function renderSpin(){
  const n = filtered().length;
  $("#spinHelp").textContent = n ? "La ruleta elige entre " + n + (n === 1 ? " lugar" : " lugares") + " según los filtros de arriba." : "No hay lugares con estos filtros.";
  $("#spinBtn").disabled = !n || spinning;
}
function showSlot(p, final){
  const slot = $("#slot");
  $("#slotEm").textContent = CATEGORIAS[p.k].e;
  $("#slotName").textContent = p.n;
  $("#slotInfo").textContent = final ? p.tipo + " · " + limpia(p.dir) + (p.precio ? " · " + p.precio : "") : p.tipo;
  slot.style.background = final ? "" : TINTS[p.k];
  slot.classList.remove("tick"); void slot.offsetWidth; slot.classList.add("tick");
}
function spin(){
  const list = filtered();
  if(!list.length || spinning) return;
  spinning = true; renderSpin();
  $("#slot").classList.remove("win"); $("#slot").classList.add("rolling");
  say(rnd(["girando… 🎲", "que decida el destino 🔮", "cruza los dedos, " + apodo() + " 🤞"]));
  const final = list.length > 1 && state.place ? rnd(list.filter(p => keyOf(p) !== keyOf(state.place))) : rnd(list);
  let i = 0; const steps = 22;
  const tick = () => {
    if(i < steps){
      showSlot(list.length > 1 ? rnd(list) : final, false);
      i++;
      setTimeout(tick, 45 + Math.pow(i / steps, 3) * 320);   // va frenando
    } else {
      showSlot(final, true);
      $("#slot").classList.remove("rolling"); $("#slot").classList.add("win");
      spinning = false; renderSpin();
      confetti(24);
      matchPlace = final;
      setTimeout(() => showMatch(final, "🎲 El destino eligió"), 650);
    }
  };
  tick();
}
$("#spinBtn").addEventListener("click", spin);
$("#slot").addEventListener("click", spin);

/* ----- Lista ----- */
const searchEl = $("#search");
searchEl.addEventListener("input", drawList);
function drawList(){
  const box = $("#places"), q = norm(searchEl.value.trim()), c = CIUDADES[state.city];
  let list = q ? enCiudad(state.city).filter(p => norm([p.n, p.tipo, p.dir, p.comuna, p.ideal].join(" ")).includes(q)) : filtered();
  box.innerHTML = "";
  list.forEach(p => box.appendChild(listItem(p)));
  if(q && !list.some(p => norm(p.n) === q)){
    const cu = document.createElement("div"); cu.className = "place"; cu.tabIndex = 0;
    cu.innerHTML = `<span class="p-em" style="background:var(--rose-l)">✨</span><div class="p-body"><div class="custom-add"></div><div class="p-line">Tu propuesta — me parece perfecto</div></div>`;
    cu.querySelector(".custom-add").textContent = "Ir a «" + searchEl.value.trim() + "»";
    cu.addEventListener("click", () => { pick({ n: searchEl.value.trim(), c: state.city, custom:true }); drawList(); say("le tienes fe a ese lugar, ¿ah? 😼"); });
    box.appendChild(cu);
  }
  if(!box.children.length) box.innerHTML = `<p class="empty">No encontré nada, escribe el nombre del lugar.</p>`;
}
function listItem(p){
  const el = document.createElement("div");
  el.className = "place" + (state.place && !state.place.custom && keyOf(state.place) === keyOf(p) ? " sel" : "");
  el.tabIndex = 0; el.setAttribute("role", "button");
  const m = CATEGORIAS[p.k], fav = state.faves.some(f => keyOf(f) === keyOf(p));
  el.innerHTML = `
    <span class="p-em"></span>
    <div class="p-body">
      <div class="p-top"><b></b><span class="p-price"></span></div>
      <div class="p-tipo"></div>
      <div class="p-line where"></div>
      <div class="p-line when"></div>
      <div class="p-links"></div>
    </div>
    <button class="fav${fav ? " on" : ""}" aria-label="Me tinca">${fav ? "♥" : "♡"}</button>`;
  el.querySelector(".p-em").textContent = m.e;
  el.querySelector(".p-em").style.background = TINTS[p.k];
  el.querySelector("b").textContent = p.n;
  el.querySelector(".p-price").textContent = p.precio;
  el.querySelector(".p-tipo").textContent = p.tipo;
  el.querySelector(".where").textContent = "📍 " + limpia(p.dir) + (p.comuna && p.comuna !== CIUDADES[p.c].nombre ? " · " + p.comuna : "");
  el.querySelector(".when").textContent = "🕒 " + (sinHorario(p.horario) ? "Horario por confirmar" : p.horario);
  const links = el.querySelector(".p-links");
  const add = (href, label) => { const a = document.createElement("a"); a.href = href; a.target = "_blank"; a.rel = "noopener"; a.textContent = label; a.addEventListener("click", e => e.stopPropagation()); links.appendChild(a); };
  add(mapsUrl(p), "Mapa ↗"); if(p.ig) add(p.ig, "Instagram ↗");
  el.querySelector(".fav").addEventListener("click", e => {
    e.stopPropagation();
    const i = state.faves.findIndex(f => keyOf(f) === keyOf(p));
    if(i >= 0) state.faves.splice(i, 1); else { state.faves.push(p); say("anotado en los que te tincan 💗"); }
    renderFaves(); drawList();
  });
  const choose = () => { pick(p); drawList(); say(rnd(["buena elección 😻", "ese me gusta 😺", "tienes buen gusto, " + apodo() + " 😼"]), "😻"); };
  el.addEventListener("click", choose);
  el.addEventListener("keydown", e => { if(e.key === "Enter" || e.key === " "){ e.preventDefault(); choose(); } });
  return el;
}

/* ----- Favoritos y selección ----- */
function renderFaves(){
  const box = $("#faves"), row = $("#faveRow");
  box.hidden = !state.faves.length; row.innerHTML = "";
  state.faves.forEach(p => {
    const b = document.createElement("button");
    b.className = "fave" + (state.place && !state.place.custom && keyOf(state.place) === keyOf(p) ? " sel" : "");
    b.textContent = CATEGORIAS[p.k].e + " " + p.n;
    b.addEventListener("click", () => { pick(p); renderFaves(); if(state.mode === "list") drawList(); say("elegiste " + p.n + " 😻", "😻"); });
    row.appendChild(b);
  });
}
function pick(p){ state.place = { ...p }; renderFaves(); updatePlaceNext(); }
function updatePlaceNext(){
  const b = $("#placeNext");
  b.disabled = !state.place;
  b.textContent = state.place ? "Vamos a " + state.place.n + " →" : ({ swipe:"Desliza y elige un lugar", spin:"Gira la ruleta 🎲" }[state.mode] || "Elige un lugar");
}
$("#placeNext").addEventListener("click", toDate);

/* ==================================================================
   4 · Cuándo
   ================================================================== */
const DIAS = ["dom","lun","mar","mié","jue","vie","sáb"], MES = ["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"];
const today = new Date(); today.setHours(0, 0, 0, 0);
function toDate(){ renderDays(); renderMoments(); renderHorario(); updateDateNext(); go("s-cuando"); say("yo diría viernes 🐟", "😺"); }
function renderDays(){
  const box = $("#days"); box.innerHTML = "";
  for(let i = 0; i < 21; i++){
    const d = new Date(today); d.setDate(d.getDate() + i);
    const b = document.createElement("button");
    b.className = "day" + (state.date && +state.date === +d ? " sel" : "");
    b.innerHTML = `<small></small><b></b><i></i>`;
    b.querySelector("small").textContent = i === 0 ? "hoy" : i === 1 ? "mañana" : DIAS[d.getDay()];
    b.querySelector("b").textContent = d.getDate();
    b.querySelector("i").textContent = MES[d.getMonth()];
    b.addEventListener("click", () => setDate(d));
    box.appendChild(b);
  }
  const sel = box.querySelector(".sel"); if(sel) sel.scrollIntoView({ inline:"center", block:"nearest" });
}
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
$("#otherDate").min = iso(today);
$("#otherDate").addEventListener("change", e => { if(e.target.value){ const [y, m, d] = e.target.value.split("-").map(Number); setDate(new Date(y, m - 1, d)); } });
function setDate(d){
  state.date = d; renderDays(); updateDateNext();
  const wd = d.getDay();
  say(wd === 5 ? "¡viernes! te lo dije 😻" : wd === 6 || wd === 0 ? "fin de semana, me gusta 😺" : "día de semana, más tranquilo 😼");
}
function renderMoments(){
  const box = $("#moments"); box.innerHTML = "";
  MOMENTOS.forEach(m => {
    const b = document.createElement("button");
    b.className = "moment" + (state.moment === m.id ? " sel" : "");
    b.innerHTML = `<span></span><b></b><small></small>`;
    b.querySelector("span").textContent = m.e; b.querySelector("b").textContent = m.n; b.querySelector("small").textContent = m.t;
    b.addEventListener("click", () => {
      state.moment = m.id; setTime(m.t); renderMoments();
      say({ almuerzo:"almuerzo, buena 🍽️", once:"la once es sagrada 🫖", cena:"cena… qué romántico 🕯️", bajon:"modo bajón activado 🌙" }[m.id]);
    });
    box.appendChild(b);
  });
}
const hh = $("#hh"), mm = $("#mm");
for(let h = 9; h <= 23; h++){ const o = document.createElement("option"); o.value = o.textContent = pad(h); hh.appendChild(o); }
["00","15","30","45"].forEach(m => { const o = document.createElement("option"); o.value = o.textContent = m; mm.appendChild(o); });
function setTime(t){ state.time = t; const [h, m] = t.split(":"); hh.value = h; mm.value = m; updateDateNext(); }
setTime(state.time);
[hh, mm].forEach(s => s.addEventListener("change", () => {
  state.time = hh.value + ":" + mm.value;
  const mo = MOMENTOS.find(m => m.t === state.time); state.moment = mo ? mo.id : null; renderMoments(); updateDateNext();
}));
function renderHorario(){
  const box = $("#horarioBox"), p = state.place;
  if(!p || p.custom){ box.hidden = true; return; }
  box.hidden = false; box.innerHTML = "";
  const t = document.createElement("span"); t.textContent = "🕒 Horario de " + p.n;
  const b = document.createElement("b"); b.textContent = sinHorario(p.horario) ? "Por confirmar (te lo averiguo yo)" : p.horario;
  box.append(t, b);
}
function fechaLarga(d){ return d.toLocaleDateString("es-CL", { weekday:"long", day:"numeric", month:"long" }); }
function updateDateNext(){
  const b = $("#dateNext");
  b.disabled = !state.date;
  b.textContent = state.date ? fechaLarga(state.date) + " · " + state.time + " →" : "Elige un día";
}
$("#dateNext").addEventListener("click", () => { renderExtras(); go("s-extras"); say("los detalles importan 😼"); });

/* ==================================================================
   5 · Extras
   ================================================================== */
function renderExtras(){
  const box = $("#extras"); box.innerHTML = "";
  EXTRAS.forEach(x => {
    const b = document.createElement("button");
    b.className = "extra" + (state.extras.has(x.id) ? " on" : "");
    b.innerHTML = `<span></span><em></em>`;
    b.querySelector("span").textContent = x.e; b.querySelector("em").textContent = x.n; b.querySelector("em").style.fontStyle = "normal";
    b.addEventListener("click", () => {
      if(state.extras.has(x.id)) state.extras.delete(x.id); else { state.extras.add(x.id); if(x.id === "sorpresa") say("no te voy a decir nada 🤐"); else say("anotado 📝"); }
      renderExtras();
    });
    box.appendChild(b);
  });
  const seg = $("#vestimenta"); seg.innerHTML = "";
  VESTIMENTA.forEach(v => {
    const b = document.createElement("button");
    b.className = state.vest === v.id ? "on" : ""; b.textContent = v.e + " " + v.n;
    b.addEventListener("click", () => { state.vest = v.id; renderExtras(); });
    seg.appendChild(b);
  });
}
const hungerEl = $("#hunger");
function renderHunger(){
  const h = HAMBRE[state.hunger];
  $("#hungerEmoji").textContent = h.e; $("#hungerText").textContent = h.n;
  $("#hungerEmoji").style.transform = `scale(${1 + state.hunger * .08})`;
}
hungerEl.addEventListener("input", () => { state.hunger = +hungerEl.value; renderHunger(); if(state.hunger >= 3) say("eso es hambre de verdad 🐷"); });
renderHunger();

/* ==================================================================
   6 · Pase y confirmación
   ================================================================== */
function pad(n){ return String(n).padStart(2, "0"); }
function placeMeta(){ const p = state.place; return p.custom ? { e:"✨", n:"Sorpresa" } : CATEGORIAS[p.k]; }
function placeWhere(){ const p = state.place, c = CIUDADES[state.city]; return p.custom ? c.nombre : limpia(p.dir) + ", " + (p.comuna || c.nombre); }
const extrasTxt = () => EXTRAS.filter(x => state.extras.has(x.id)).map(x => x.e + " " + x.n);
const vestObj = () => VESTIMENTA.find(v => v.id === state.vest);

function renderTicket(){
  const p = state.place, m = placeMeta();
  $("#tEm").textContent = m.e;
  $("#tPlace").textContent = p.n;
  $("#tWhere").textContent = placeWhere();
  $("#ticketNo").textContent = "Nº " + String(Math.floor(1000 + Math.random() * 9000));
  const rows = [
    ["Fecha", fechaLarga(state.date)],
    ["Hora", state.time + " h"],
    ["Vestimenta", vestObj().e + " " + vestObj().n],
    ["Hambre", HAMBRE[state.hunger].e + " " + HAMBRE[state.hunger].n],
  ];
  if(p.precio) rows.push(["Precio", p.precio + " · " + PRECIOS[p.precio]]);
  const ex = extrasTxt();
  if(ex.length) rows.push(["Extras", ex.join(" · "), true]);
  const msg = $("#msg").value.trim();
  if(msg) rows.push(["Su mensaje", "“" + msg + "”", true]);
  const g = $("#tGrid"); g.innerHTML = "";
  rows.forEach(([k, v, full]) => {
    const d = document.createElement("div"); if(full) d.className = "full";
    const s = document.createElement("small"); s.textContent = k;
    const b = document.createElement("b"); b.textContent = v;
    d.append(s, b); g.appendChild(d);
  });
}
function gcalUrl(){
  const d = state.date, [h, m] = state.time.split(":").map(Number);
  const f = x => `${x.getFullYear()}${pad(x.getMonth() + 1)}${pad(x.getDate())}T${pad(x.getHours())}${pad(x.getMinutes())}00`;
  const start = new Date(d.getFullYear(), d.getMonth(), d.getDate(), h, m), end = new Date(start.getTime() + 2.5 * 3600e3);
  const u = new URL("https://calendar.google.com/calendar/render");
  u.searchParams.set("action", "TEMPLATE");
  u.searchParams.set("text", "💘 Cita" + (CONFIG.tuNombre ? " con " + CONFIG.tuNombre : "") + " — " + state.place.n);
  u.searchParams.set("dates", f(start) + "/" + f(end));
  u.searchParams.set("ctz", "America/Santiago");
  u.searchParams.set("location", state.place.n + ", " + placeWhere() + ", Chile");
  const ex = extrasTxt();
  u.searchParams.set("details", "Dijiste que sí 😼" + (ex.length ? "\nExtras: " + ex.join(", ") : "") + "\nVestimenta: " + vestObj().n);
  return u.toString();
}
function waUrl(){
  const m = placeMeta(), msg = $("#msg").value.trim(), ex = extrasTxt();
  let t = `¡Sí! 💘 Acepto la cita.\n\n` +
          `${m.e} *${state.place.n}*\n📍 ${placeWhere()}\n📅 ${fechaLarga(state.date)}\n🕗 ${state.time} h\n` +
          `${vestObj().e} Vamos ${vestObj().n.toLowerCase()}\n${HAMBRE[state.hunger].e} Hambre: ${HAMBRE[state.hunger].n.toLowerCase()}`;
  if(ex.length) t += `\n\nExtras:\n` + ex.map(x => "• " + x).join("\n");
  if(msg) t += `\n\n💬 ${msg}`;
  t += `\n\n— tu ${apodo()}, ${NAME} 💗`;
  return "https://wa.me/" + CONFIG.telefono.replace(/\D/g, "") + "?text=" + encodeURIComponent(t);
}
$("#confirmBtn").addEventListener("click", () => {
  renderTicket();
  $("#waBtn").href = waUrl();
  $("#gcalBtn").href = gcalUrl();
  $("#mapBtn").href = mapsUrl(state.place);
  go("s-pase");
  confetti(80);
  say("lo logramos 😻 ahora mándale la confirmación", "😻");
});
