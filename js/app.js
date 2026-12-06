/* ==================================================================
   Lógica (no necesitas tocar nada de aquí para abajo)
   ================================================================== */
const $ = s => document.querySelector(s);
const params = new URLSearchParams(location.search);
const NAME = (params.get("para") || CONFIG.nombre).trim().slice(0,30) || "Renata";
document.querySelectorAll(".name").forEach(el => el.textContent = NAME);
document.title = "Una pregunta para " + NAME;

const state = { city:null, cat:null, precio:null, place:null, date:null, time:"20:00" };

/* ---------- Gato ---------- */
const bubble = $("#bubble"), catBtn = $("#catBtn");
let bubbleTimer;
function say(text, face){
  bubble.textContent = text;
  bubble.classList.add("show");
  if(face) catBtn.textContent = face;
  catBtn.classList.remove("wiggle"); void catBtn.offsetWidth; catBtn.classList.add("wiggle");
  clearTimeout(bubbleTimer);
  bubbleTimer = setTimeout(()=>bubble.classList.remove("show"), 4200);
}
const catRandom = ["miau 😼","yo solo estoy de adorno 😺","no me mires a mí, decide tú 😼","él está nervioso, se le nota 🙀","dale, que tengo hambre 😹"];
catBtn.addEventListener("click", ()=> say(catRandom[Math.floor(Math.random()*catRandom.length)]));
setTimeout(()=> say("psst… dile que sí 😼"), 1400);

/* ---------- Navegación ---------- */
const STEP = { "s-ask":0, "s-city":1, "s-food":1, "s-place":1, "s-date":2, "s-confirm":3, "s-done":4 };
function go(id){
  document.querySelectorAll(".screen").forEach(s => s.classList.toggle("active", s.id === id));
  const step = STEP[id];
  document.querySelectorAll("#dots span").forEach((d,i)=>{
    d.classList.toggle("on", i === step);
    d.classList.toggle("done", i < step);
  });
  window.scrollTo({top:0, behavior:"smooth"});
}
document.querySelector("#dots span").classList.add("on");
document.querySelectorAll("[data-back]").forEach(b => b.addEventListener("click", ()=> go(b.dataset.back)));

/* ---------- Confeti ---------- */
function confetti(n=40){
  const box = $("#confetti"), set = ["💘","💖","💕","✨","🌸","🤍"];
  for(let i=0;i<n;i++){
    const s = document.createElement("span");
    s.textContent = set[Math.floor(Math.random()*set.length)];
    s.style.left = Math.random()*100 + "vw";
    s.style.fontSize = (16 + Math.random()*22) + "px";
    s.style.setProperty("--r", (Math.random()*720 - 360) + "deg");
    s.style.animationDuration = (2.4 + Math.random()*2.4) + "s";
    s.style.animationDelay = (Math.random()*0.8) + "s";
    box.appendChild(s);
    setTimeout(()=> s.remove(), 6000);
  }
}

/* ==================================================================
   PASO 1 — el botón "No" que escapa
   ================================================================== */
const yesBtn = $("#yesBtn"), noBtn = $("#noBtn"), card = $("#card"), tear = $("#tear"), askSub = $("#askSub");
const SUB_0 = "Tengo un plan. Solo falta que digas que sí.";
const SUB_1 = "El “No” no está disponible por ahora.";
const SUB_2 = "Puedes seguir intentando, yo espero ☕";
const STATES = [
  { l:"No",                     s:SUB_0, t:0 },
  { l:"nope",                   s:SUB_0, t:0,   c:"uy, casi 😼" },
  { l:"más rápido",             s:SUB_0, t:0,   c:"psst… dile que sí 😼" },
  { l:"sigo aquí",              s:SUB_1, t:38,  c:"¡rompiste la tarjeta! 🙀" },
  { l:"pista: es el otro",      s:SUB_1, t:70,  c:"amiga, dile que sí 😼" },
  { l:"hay un botón más grande",s:SUB_1, t:96,  c:"amiga, dile que sí 😼" },
  { l:"me canso yo antes",      s:SUB_1, t:122, c:"este botón es más porfiado que tú 😹" },
  { l:"…",                      s:SUB_2, t:150, c:"yo que tú, el botón grande 😼" },
  { l:"ya, en serio, el otro",  s:SUB_2, t:176, c:"ya po, " + NAME + " 😹" },
  { l:"ok, última oportunidad", s:SUB_2, t:200, c:"última, última 👀" },
];

// borde dentado de la rotura
(function buildTear(){
  const N = 40, pts = [];
  const jag = () => 3 + Math.random()*11;
  for(let i=0;i<=N;i++) pts.push(`${i%2 ? jag().toFixed(1) : 0}px ${(i/N*100).toFixed(2)}%`);
  for(let i=N;i>=0;i--) pts.push(`calc(100% - ${i%2 ? 0 : jag().toFixed(1)}px) ${(i/N*100).toFixed(2)}%`);
  tear.style.clipPath = `polygon(${pts.join(",")})`;
})();

let attempts = 0, floating = false, lastEsc = 0, ptr = {x:-999, y:-999}, noDone = false;
addEventListener("pointermove", e => { ptr.x = e.clientX; ptr.y = e.clientY; }, {passive:true});

function overlaps(x, y, w, h, r, pad){
  return x < r.right + pad && x + w > r.left - pad && y < r.bottom + pad && y + h > r.top - pad;
}

function moveNo(){
  const w = noBtn.offsetWidth, h = noBtn.offsetHeight, m = 14;
  const maxX = Math.max(m, innerWidth - w - m), maxY = Math.max(m, innerHeight - h - 96);
  const yesR = yesBtn.getBoundingClientRect();
  const catR = $(".cat").getBoundingClientRect();
  let best = null;
  for(let i=0;i<40;i++){
    const x = m + Math.random()*(maxX - m), y = m + Math.random()*(maxY - m);
    if(overlaps(x, y, w, h, yesR, 18)) continue;
    if(overlaps(x, y, w, h, catR, 10)) continue;
    const dx = x + w/2 - ptr.x, dy = y + h/2 - ptr.y;
    if(Math.hypot(dx, dy) < 160) continue;
    best = {x, y}; break;
  }
  if(!best) best = { x: m + Math.random()*(maxX - m), y: m };
  noBtn.style.left = best.x + "px";
  noBtn.style.top  = best.y + "px";
}

function escapeNo(){
  if(noDone) return;
  const now = Date.now();
  if(now - lastEsc < 280) return;
  lastEsc = now;
  attempts++;

  if(attempts >= STATES.length){ finishNo(); return; }
  const st = STATES[attempts];

  if(!floating){
    const r = noBtn.getBoundingClientRect();
    document.body.appendChild(noBtn);
    noBtn.classList.add("floating");
    noBtn.style.left = r.left + "px";
    noBtn.style.top  = r.top + "px";
    void noBtn.offsetWidth;
    floating = true;
  }
  noBtn.textContent = st.l;
  requestAnimationFrame(moveNo);

  askSub.textContent = st.s;
  tear.style.width = st.t + "px";
  yesBtn.style.setProperty("--grow", (1 + attempts*0.045).toFixed(3));
  if(st.c) say(st.c);
  card.classList.remove("shake"); void card.offsetWidth; card.classList.add("shake");
}

function finishNo(){
  noDone = true;
  noBtn.classList.add("gone");
  setTimeout(()=> noBtn.remove(), 400);
  tear.style.width = "0px";
  askSub.textContent = "Ya no hay botón de “No”.";
  yesBtn.style.setProperty("--grow", "1");
  const call = $("#callBtn");
  call.href = "tel:+" + CONFIG.telefono.replace(/\D/g, "");
  call.classList.add("show");
  say("rompiste el no, humana 😼");
}

noBtn.addEventListener("pointerenter", e => { if(e.pointerType === "mouse") escapeNo(); });
noBtn.addEventListener("pointerdown",  e => { e.preventDefault(); escapeNo(); });
noBtn.addEventListener("click",        e => { e.preventDefault(); escapeNo(); });
noBtn.addEventListener("focus",        () => { if(attempts > 0) escapeNo(); });
addEventListener("resize", () => { if(floating && !noDone) moveNo(); });

yesBtn.addEventListener("click", ()=>{
  if(floating && !noDone){ noBtn.classList.add("gone"); setTimeout(()=> noBtn.remove(), 400); noDone = true; }
  confetti(46);
  say("¡sabía! 😻", "😻");
  setTimeout(()=> go("s-city"), 350);
});

/* ==================================================================
   PASO 2 — ciudad, comida y lugar
   ================================================================== */
const ALL = "todos";
const enCiudad = key => LOCALES.filter(l => l.c === key);
const citiesEl = $("#cities");
Object.entries(CIUDADES).forEach(([key, c])=>{
  const n = enCiudad(key).length;
  const b = document.createElement("button");
  b.className = "city";
  b.innerHTML = `<span class="em"></span><span class="txt"><b></b><small></small></span><span class="count"></span>`;
  b.querySelector(".em").textContent = c.e;
  b.querySelector("b").textContent = c.nombre;
  b.querySelector("small").textContent = c.sub;
  b.querySelector(".count").textContent = n + " lugares";
  b.addEventListener("mouseenter", ()=> say(c.gato || "buena elección 😼"));
  b.addEventListener("click", ()=>{ state.city = key; state.cat = null; state.place = null; renderFoods(); go("s-food"); });
  citiesEl.appendChild(b);
});

function renderFoods(){
  const c = CIUDADES[state.city], here = enCiudad(state.city);
  $("#foodSub").textContent = "En " + c.nombre + " hay " + here.length + " lugares. Tú eliges, yo me encargo del resto.";
  const box = $("#foods"); box.innerHTML = "";
  Object.entries(CATEGORIAS).forEach(([k, meta])=>{
    const n = here.filter(l => l.k === k).length;
    if(!n) return;
    const b = document.createElement("button");
    b.className = "food";
    b.innerHTML = `<span class="em"></span><span class="t"></span><small></small>`;
    b.querySelector(".em").textContent = meta.e;
    b.querySelector(".t").textContent = meta.n;
    b.querySelector("small").textContent = n + (n === 1 ? " lugar" : " lugares");
    b.addEventListener("mouseenter", ()=> say(meta.cat, "😺"));
    b.addEventListener("click", ()=> openCat(k));
    box.appendChild(b);
  });
  $("#allBtn").textContent = "📋 Ver los " + here.length + " lugares";
}
function openCat(k, pick){
  state.cat = k; state.place = pick || null; state.precio = null;
  renderPlaces(); go("s-place");
  const meta = catMeta(k);
  if(pick){ say("el destino eligió " + pick.n + " 🎲", "😻"); setTimeout(()=> scrollToSel(), 450); }
  else say(meta.cat, "😺");
}
$("#allBtn").addEventListener("click", ()=> openCat(ALL));
$("#luckyBtn").addEventListener("click", ()=>{
  const here = enCiudad(state.city);
  const p = here[Math.floor(Math.random()*here.length)];
  openCat(p.k, p);
});

function catMeta(k){
  return k === ALL ? { e:"📋", n:"Todos los lugares", cat:"hay para todos los gustos 😼" } : CATEGORIAS[k];
}
function limpia(dir){ return (dir || "").replace(/\s*\([^)]*\)/g, "").trim(); }
function mapsUrl(p){
  const q = p.custom ? `${p.n}, ${CIUDADES[state.city].nombre}, Chile`
                     : `${p.n}, ${limpia(p.dir)}, ${p.comuna || CIUDADES[state.city].nombre}, Chile`;
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
}
const sinHorario = h => !h || /por confirmar|^confirmar/i.test(h) && !/\d/.test(h);

const searchEl = $("#search"), placesEl = $("#places"), placeNext = $("#placeNext");
function norm(s){ return (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }

function renderPlaces(){
  const c = CIUDADES[state.city], meta = catMeta(state.cat);
  $("#chipEm").textContent = meta.e;
  $("#chipName").textContent = meta.n;
  $("#chipSub").textContent = c.nombre + " · elige uno o busca tu favorito";
  searchEl.value = "";
  renderFilters();
  drawPlaces();
}

function baseList(){
  const here = enCiudad(state.city);
  return state.cat === ALL ? here : here.filter(l => l.k === state.cat);
}
function renderFilters(){
  const box = $("#filters"); box.innerHTML = "";
  const precios = [...new Set(baseList().map(l => l.precio))].sort((a,b)=> a.length - b.length);
  if(precios.length < 2) return;
  [null, ...precios].forEach(pr => {
    const b = document.createElement("button");
    b.className = "fchip" + (state.precio === pr ? " on" : "");
    b.textContent = pr || "Todos";
    if(pr) b.title = PRECIOS[pr] + " por persona";
    b.setAttribute("aria-pressed", state.precio === pr);
    b.addEventListener("click", ()=>{
      state.precio = pr; renderFilters(); drawPlaces();
      if(pr === "$") say("salida económica, me gusta 😺");
      if(pr === "$$$" || pr === "$$$$") say("uy, vamos con todo 💸", "😻");
    });
    box.appendChild(b);
  });
}

function drawPlaces(){
  const c = CIUDADES[state.city];
  const q = norm(searchEl.value.trim());
  // con búsqueda, busca en toda la ciudad; sin búsqueda, solo en la categoría
  let list = q ? enCiudad(state.city).filter(p => norm([p.n, p.tipo, p.dir, p.comuna, p.ideal].join(" ")).includes(q))
               : baseList();
  if(state.precio && !q) list = list.filter(p => p.precio === state.precio);
  $("#placesLabel").textContent = q ? "Resultados en " + c.nombre : (list.length + (list.length === 1 ? " lugar" : " lugares"));
  placesEl.innerHTML = "";
  list.forEach(p => placesEl.appendChild(placeItem(p)));
  if(q && !list.some(p => norm(p.n) === q)){
    placesEl.appendChild(placeItem({ n: searchEl.value.trim(), comuna: c.nombre, ideal: "Tu propuesta — me parece perfecto", custom:true }));
  }
  if(!placesEl.children.length) placesEl.innerHTML = `<p class="empty">No encontré nada, escribe el nombre del lugar.</p>`;
  placeNext.disabled = !state.place;
}

function isSel(p){ return state.place && state.place.n === p.n && state.place.c === p.c && !!state.place.custom === !!p.custom; }

function placeItem(p){
  const el = document.createElement("div");
  el.className = "place" + (p.custom ? " custom" : "") + (isSel(p) ? " sel" : "");
  el.setAttribute("role", "button"); el.tabIndex = 0;
  const em = p.custom ? "✨" : CATEGORIAS[p.k].e;
  el.innerHTML = `
    <span class="pem" aria-hidden="true"></span>
    <div class="pbody">
      <div class="ptop"><b></b><span class="price"></span></div>
      <div class="tipo"></div>
      <div class="info"></div>
      <div class="ideal"></div>
      <div class="links"></div>
    </div>
    <span class="check" aria-hidden="true">✓</span>`;
  el.querySelector(".pem").textContent = em;
  el.querySelector("b").textContent = p.custom ? "Ir a «" + p.n + "»" : p.n;
  const price = el.querySelector(".price");
  if(p.precio){ price.textContent = p.precio; price.title = PRECIOS[p.precio] + " por persona"; } else price.remove();
  const tipo = el.querySelector(".tipo");
  if(p.tipo) tipo.textContent = p.tipo; else tipo.remove();
  const info = el.querySelector(".info");
  if(!p.custom){
    const where = document.createElement("span"); where.textContent = "📍 " + limpia(p.dir) + (p.comuna && p.comuna !== CIUDADES[state.city].nombre ? " · " + p.comuna : "");
    const when = document.createElement("span"); when.className = "when" + (sinHorario(p.horario) ? " tbc" : "");
    when.textContent = "🕒 " + (sinHorario(p.horario) ? "Horario por confirmar" : p.horario);
    info.append(where, when);
  } else info.remove();
  const ideal = el.querySelector(".ideal");
  if(p.ideal) ideal.textContent = (p.custom ? "" : "💡 ") + p.ideal; else ideal.remove();
  const links = el.querySelector(".links");
  if(!p.custom){
    const add = (href, label)=>{
      const a = document.createElement("a");
      a.href = href; a.target = "_blank"; a.rel = "noopener"; a.textContent = label;
      a.addEventListener("click", e => e.stopPropagation());
      links.appendChild(a);
    };
    add(mapsUrl(p), "Mapa ↗");
    if(p.ig) add(p.ig, "Instagram ↗");
  } else links.remove();

  const pick = ()=>{
    state.place = {...p};
    placesEl.querySelectorAll(".place").forEach(x => x.classList.remove("sel"));
    el.classList.add("sel");
    placeNext.disabled = false;
    say(p.custom ? "le tienes fe a ese lugar, ¿ah? 😼" : "buena elección 😻", "😻");
  };
  el.addEventListener("click", pick);
  el.addEventListener("keydown", e => { if(e.key === "Enter" || e.key === " "){ e.preventDefault(); pick(); } });
  return el;
}
function scrollToSel(){
  const s = placesEl.querySelector(".place.sel");
  if(s) s.scrollIntoView({ behavior:"smooth", block:"center" });
}
searchEl.addEventListener("input", drawPlaces);
$("#luckyPlace").addEventListener("click", ()=>{
  let list = baseList();
  if(state.precio) list = list.filter(p => p.precio === state.precio);
  if(!list.length) return;
  const others = list.length > 1 && state.place ? list.filter(p => !isSel(p)) : list;
  state.place = {...others[Math.floor(Math.random()*others.length)]};
  searchEl.value = ""; drawPlaces(); scrollToSel();
  say("el destino eligió " + state.place.n + " 🎲", "😻");
});
placeNext.addEventListener("click", ()=>{ renderCal(); renderHorario(); go("s-date"); say("yo diría viernes 🐟", "😺"); });

function renderHorario(){
  const box = $("#horarioBox"), p = state.place;
  box.innerHTML = "";
  if(p.custom){ box.style.display = "none"; return; }
  box.style.display = "";
  const t = document.createElement("span"); t.textContent = "🕒 Horario de " + p.n;
  const h = document.createElement("b");
  h.textContent = sinHorario(p.horario) ? "Por confirmar (te lo averiguo yo)" : p.horario;
  box.append(t, h);
}

/* ==================================================================
   PASO 3 — calendario y hora
   ================================================================== */
const MESES = ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
const today = new Date(); today.setHours(0,0,0,0);
let calMonth = new Date(today.getFullYear(), today.getMonth(), 1);
const maxMonth = new Date(today.getFullYear(), today.getMonth() + 6, 1);

function renderCal(){
  $("#calTitle").textContent = MESES[calMonth.getMonth()] + " " + calMonth.getFullYear();
  $("#calPrev").disabled = calMonth <= new Date(today.getFullYear(), today.getMonth(), 1);
  $("#calNext").disabled = calMonth >= maxMonth;
  const g = $("#calGrid"); g.innerHTML = "";
  ["L","M","M","J","V","S","D"].forEach(d => { const s = document.createElement("div"); s.className = "wd"; s.textContent = d; g.appendChild(s); });
  const offset = (calMonth.getDay() + 6) % 7;
  for(let i=0;i<offset;i++) g.appendChild(document.createElement("div"));
  const days = new Date(calMonth.getFullYear(), calMonth.getMonth() + 1, 0).getDate();
  for(let d=1; d<=days; d++){
    const date = new Date(calMonth.getFullYear(), calMonth.getMonth(), d);
    const b = document.createElement("button");
    b.className = "day"; b.textContent = d;
    if(date < today) b.disabled = true;
    if(+date === +today) b.classList.add("today");
    if(state.date && +date === +state.date) b.classList.add("sel");
    b.addEventListener("click", ()=>{
      state.date = date; renderCal(); updateHint();
      const wd = date.getDay();
      say(wd === 5 ? "¡viernes! te lo dije 😻" : wd === 6 || wd === 0 ? "fin de semana, me gusta 😺" : "día de semana, más tranquilo 😼");
    });
    g.appendChild(b);
  }
}
$("#calPrev").addEventListener("click", ()=>{ calMonth = new Date(calMonth.getFullYear(), calMonth.getMonth() - 1, 1); renderCal(); });
$("#calNext").addEventListener("click", ()=>{ calMonth = new Date(calMonth.getFullYear(), calMonth.getMonth() + 1, 1); renderCal(); });

const hh = $("#hh"), mm = $("#mm");
for(let h=9; h<=23; h++){ const o = document.createElement("option"); o.value = o.textContent = String(h).padStart(2,"0"); hh.appendChild(o); }
["00","15","30","45"].forEach(m => { const o = document.createElement("option"); o.value = o.textContent = m; mm.appendChild(o); });
hh.value = "20"; mm.value = "00";

function setTime(t){
  state.time = t;
  const [h, m] = t.split(":"); hh.value = h; mm.value = m;
  document.querySelectorAll(".preset").forEach(p => p.classList.toggle("sel", p.dataset.t === t));
  updateHint();
}
[hh, mm].forEach(s => s.addEventListener("change", ()=> setTime(hh.value + ":" + mm.value)));
document.querySelectorAll(".preset").forEach(p => p.addEventListener("click", ()=>{
  setTime(p.dataset.t);
  say({ "13:30":"almuerzo, buena 🍽️", "17:30":"la once es sagrada ☕", "20:30":"cena… qué romántico 🕯️" }[p.dataset.t]);
}));

function fechaLarga(d){
  return d.toLocaleDateString("es-CL", { weekday:"long", day:"numeric", month:"long" });
}
function updateHint(){
  const h = $("#dateHint");
  if(!state.date){ h.textContent = "Elige un día"; $("#dateNext").disabled = true; return; }
  h.innerHTML = ""; const b = document.createElement("b");
  b.textContent = fechaLarga(state.date) + " · " + state.time + " h";
  h.appendChild(b);
  $("#dateNext").disabled = false;
}
$("#dateNext").addEventListener("click", ()=>{ renderSummary("#summary"); go("s-confirm"); say("casi casi 👀", "😼"); });

/* ==================================================================
   PASO 4 — confirmar
   ================================================================== */
function placeMeta(){
  const p = state.place;
  return p.custom ? (state.cat === ALL ? { e:"✨", n:"Sorpresa" } : catMeta(state.cat)) : CATEGORIAS[p.k];
}
function placeWhere(){
  const p = state.place, c = CIUDADES[state.city];
  return p.custom ? c.nombre : limpia(p.dir) + ", " + (p.comuna || c.nombre);
}
function renderSummary(sel){
  const meta = placeMeta(), p = state.place;
  const rows = [
    ["Lugar",  p.n],
    ["Dónde",  placeWhere()],
    ["Comida", meta.e + " " + (p.tipo || meta.n)],
    ["Fecha",  fechaLarga(state.date)],
    ["Hora",   state.time + " h"],
  ];
  if(p.precio) rows.push(["Precio", p.precio + " · " + PRECIOS[p.precio]]);
  const box = $(sel); box.innerHTML = "";
  rows.forEach(([k, v])=>{
    const r = document.createElement("div"); r.className = "row";
    const s = document.createElement("span"); s.textContent = k;
    const b = document.createElement("b"); b.textContent = v;
    r.append(s, b); box.appendChild(r);
  });
}

function pad(n){ return String(n).padStart(2, "0"); }
function gcalUrl(){
  const d = state.date, [h, m] = state.time.split(":").map(Number);
  const start = `${d.getFullYear()}${pad(d.getMonth()+1)}${pad(d.getDate())}T${pad(h)}${pad(m)}00`;
  const endDate = new Date(d.getFullYear(), d.getMonth(), d.getDate(), h + 2, m);
  const end = `${endDate.getFullYear()}${pad(endDate.getMonth()+1)}${pad(endDate.getDate())}T${pad(endDate.getHours())}${pad(endDate.getMinutes())}00`;
  const u = new URL("https://calendar.google.com/calendar/render");
  u.searchParams.set("action", "TEMPLATE");
  u.searchParams.set("text", "💘 Cita" + (CONFIG.tuNombre ? " con " + CONFIG.tuNombre : "") + " — " + state.place.n);
  u.searchParams.set("dates", start + "/" + end);
  u.searchParams.set("ctz", "America/Santiago");
  u.searchParams.set("location", state.place.n + ", " + placeWhere() + ", Chile");
  u.searchParams.set("details", "Dijiste que sí 😼");
  return u.toString();
}
function waUrl(){
  const meta = placeMeta();
  const msg = $("#msg").value.trim();
  let t = `¡Sí! 💘 Acepto la cita.\n\n` +
          `${meta.e} *${state.place.n}*\n` +
          `📍 ${placeWhere()}\n` +
          `📅 ${fechaLarga(state.date)}\n` +
          `🕗 ${state.time} h`;
  if(msg) t += `\n\n💬 ${msg}`;
  t += `\n\n— ${NAME}`;
  return "https://wa.me/" + CONFIG.telefono.replace(/\D/g, "") + "?text=" + encodeURIComponent(t);
}

$("#confirmBtn").addEventListener("click", ()=>{
  renderSummary("#summaryDone");
  $("#waBtn").href = waUrl();
  $("#gcalBtn").href = gcalUrl();
  $("#mapBtn").href = mapsUrl(state.place);
  $("#mapBtn").style.display = state.place.custom ? "none" : "";
  $("#sign").textContent = CONFIG.tuNombre ? "— con cariño, " + CONFIG.tuNombre : "";
  go("s-done");
  confetti(70);
  say("lo logramos 😻💘 ahora mándale la confirmación", "😻");
});
