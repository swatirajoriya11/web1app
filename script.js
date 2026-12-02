/* Startup Bana — vanilla JS single page app (hash routing, localStorage) */

const IDEAS = [
  { id: 1, emoji: "🤖", title: "AI Study Assistant", cat: "EdTech", diff: "Medium",
    desc: "Students ko personalised study plans aur doubt-solving nahi mil paate.",
    audience: "School & college students (Class 8-12, UG)", model: "Freemium + Premium Subscription",
    steps: ["Ek subject (jaise Maths) se shuru karo", "Chhota MVP: doubt-solving chatbot", "50 students se feedback lo", "Premium plan: study planner + test series"] },
  { id: 2, emoji: "👕", title: "Sustainable Fashion Brand", cat: "Fashion", diff: "Medium",
    desc: "Fast fashion se environment ko bahut nuksaan ho raha hai.",
    audience: "Eco-conscious youth (18-35 years)", model: "Direct-to-Consumer (D2C)",
    steps: ["Organic/recycled fabric suppliers dhundo", "10-15 products ka chhota collection", "Instagram + website se pre-orders", "Repeat customers ke liye community banao"] },
  { id: 3, emoji: "📣", title: "Local Business Marketing Studio", cat: "Marketing", diff: "Easy",
    desc: "Chhote dukandaar ke paas social media aur ads ke liye time aur skill nahi hai.",
    audience: "Local shops, cafes, clinics", model: "Monthly retainer packages",
    steps: ["5 local businesses se free pilot", "Case study banao", "Fixed-price packages launch karo", "Freelancers ki team banao"] },
  { id: 4, emoji: "🤝", title: "Neighbourhood Skill Community", cat: "Community", diff: "Easy",
    desc: "Log apne area mein skills sikhne-sikhane ke liye platform dhundte hain.",
    audience: "Housewives, students, retirees", model: "Event fees + membership",
    steps: ["WhatsApp group se shuru karo", "Weekend workshops host karo", "Local trainers ko onboard karo", "App ya website launch karo"] },
  { id: 5, emoji: "♻️", title: "Waste-to-Product Startup", cat: "Cleantech", diff: "Hard",
    desc: "Plastic aur kapde ka kachra recycle hokar useful products ban sakta hai.",
    audience: "Eco brands, corporates, households", model: "B2B supply + retail products",
    steps: ["Ek waste type chuno (jaise plastic bottles)", "Collection partners fix karo", "Prototype product banao", "Corporates ko CSR ke liye pitch karo"] },
  { id: 6, emoji: "🍱", title: "Healthy Tiffin Service", cat: "FoodTech", diff: "Medium",
    desc: "Office aur hostel walon ko ghar jaisa healthy khana time par nahi milta.",
    audience: "Working professionals, hostel students", model: "Weekly/monthly subscription",
    steps: ["Ek area aur 20 customers se shuru karo", "Fixed weekly menu banao", "Cloud kitchen ya home chefs se partner karo", "Delivery routes optimize karo"] }
];

const CATEGORIES = ["All", "EdTech", "Fashion", "Marketing", "Community", "Cleantech", "FoodTech"];

const FUNDING = [
  { icon: "👟", name: "Bootstrapping", range: "Apna paisa (₹0 - ₹2L)",
    desc: "Apne savings ya personal funds se startup shuru karo. Full control rehta hai par growth slow ho sakta hai.",
    elig: ["Apni savings ready honi chahiye", "Risk lena ka willingness", "Lean operations plan"] },
  { icon: "👨‍👩‍👧", name: "Friends & Family", range: "₹2L - ₹10L",
    desc: "Doston aur family se chote investments lo. Formal paperwork zaroori hai taaki future mein misunderstandings na hon.",
    elig: ["Clear business plan", "Legal agreement", "Honest risk disclosure"] },
  { icon: "🏆", name: "Grants & Competitions", range: "₹1L - ₹25L",
    desc: "Government schemes aur startup competitions se non-dilutive funding mil sakti hai. Eligibility har scheme ki alag hoti hai.",
    elig: ["Registered entity (aksar)", "Innovative idea", "Application aur pitch ready"] },
  { icon: "😇", name: "Angel Investors", range: "₹25L - ₹2Cr",
    desc: "Early-stage investors jo equity ke badle paisa aur mentorship dete hain.",
    elig: ["Working MVP", "Early traction", "Pitch deck aur financials"] },
  { icon: "🏦", name: "Venture Capital", range: "₹2Cr+",
    desc: "Scalable startups ke liye bade funds. Strong growth aur market size dikhana padta hai.",
    elig: ["Proven traction", "Large market", "Strong founding team"] }
];

const ROADMAP = [
  ["Idea validate karo", "20 potential customers se baat karo aur problem confirm karo."],
  ["Business model likho", "Kamayi kaise hogi, cost kitni aayegi — simple 1-page plan."],
  ["MVP banao", "Sabse chhota version jo real problem solve kare."],
  ["Pehle customers pao", "10 paying ya active users ka target rakho."],
  ["Legal & registration", "Business registration, GST aur bank account setup."],
  ["Funding ke liye ready ho", "Pitch deck, financials aur traction numbers tayyar karo."]
];

/* ---------- storage ---------- */
const store = {
  get(key, fallback) { try { const v = localStorage.getItem("sb_" + key); return v ? JSON.parse(v) : fallback; } catch { return fallback; } },
  set(key, val) { try { localStorage.setItem("sb_" + key, JSON.stringify(val)); } catch {} }
};
const state = {
  saved: store.get("saved", []),
  roadmap: store.get("roadmap", []),
  elig: store.get("elig", {}),
  category: "All",
  query: ""
};

/* ---------- helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const view = $("#view");
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toast.timer); toast.timer = setTimeout(() => t.classList.remove("show"), 1800);
}

function readiness() {
  const total = FUNDING.reduce((n, s) => n + s.elig.length, 0);
  const done = Object.values(state.elig).filter(Boolean).length;
  return Math.round((done / total) * 100);
}

/* ---------- views ---------- */
function dashboard() {
  view.innerHTML = `
    <section class="hero">
      <h2>Welcome Back, Founder! 🚀</h2>
      <p>Chalo, aaj apne startup ko ek step aage le jaate hain.</p>
      <div class="actions">
        <a class="btn btn-orange" href="#/ideas">💡 Naye Ideas Dekho</a>
        <a class="btn btn-dark" href="#/roadmap">Roadmap Banao</a>
      </div>
    </section>
    <section class="stats">
      <div class="stat"><div class="ico green">🔖</div><div class="num">${state.saved.length}</div><div class="lbl">Saved Startup Ideas</div></div>
      <div class="stat"><div class="ico orange">🛡️</div><div class="num">${readiness()}%</div><div class="lbl">Funding Readiness</div></div>
      <div class="stat"><div class="ico blue">₹</div><div class="num">₹1.2L</div><div class="lbl">Estimated Startup Cost</div></div>
      <div class="stat"><div class="ico teal">🎯</div><div class="num">₹50K</div><div class="lbl">Monthly Revenue Goal</div></div>
    </section>`;
}

function ideaCard(i) {
  const saved = state.saved.includes(i.id);
  return `
    <article class="card">
      <div class="top"><span class="emoji">${i.emoji}</span>
        <button class="bookmark ${saved ? "saved" : ""}" data-save="${i.id}" aria-label="Save idea">${saved ? "🔖" : "🏷️"}</button></div>
      <h3>${esc(i.title)}</h3>
      <div class="tags"><span class="tag">${esc(i.cat)}</span><span class="tag diff">${esc(i.diff)}</span></div>
      <p class="desc">${esc(i.desc)}</p>
      <div class="meta"><span>👥 ${esc(i.audience)}</span><span>₹ ${esc(i.model)}</span></div>
      <div class="btns">
        <button class="btn btn-outline" data-details="${i.id}">Details Dekho</button>
        <button class="btn btn-orange" data-save="${i.id}">${saved ? "Saved ✓" : "Save Idea"}</button>
      </div>
    </article>`;
}

function ideas() {
  view.innerHTML = `
    <h1 class="page-title">💡 Startup Ideas</h1>
    <p class="page-sub">Ready-made ideas se inspiration lo aur apna startup shuru karo.</p>
    <div class="search-row">
      <label class="search">🔍 <input id="q" placeholder="Idea search karo... (e.g. AI)" value="${esc(state.query)}" /></label>
      <div class="chips">${CATEGORIES.map((c) => `<button class="chip ${c === state.category ? "active" : ""}" data-cat="${c}">${c}</button>`).join("")}</div>
    </div>
    <div class="grid" id="grid"></div>`;
  renderGrid();
}

function renderGrid() {
  const q = state.query.trim().toLowerCase();
  const list = IDEAS.filter((i) =>
    (state.category === "All" || i.cat === state.category) &&
    (!q || (i.title + i.desc + i.cat).toLowerCase().includes(q)));
  $("#grid").innerHTML = list.length ? list.map(ideaCard).join("") : `<p class="empty">Koi idea nahi mila. Doosra keyword try karo.</p>`;
}

function funding() {
  view.innerHTML = `
    <h1 class="page-title">💰 Funding Zone</h1>
    <p class="page-sub">Funding journey samjho aur apni readiness check karo.</p>
    <div class="warning"><span>⚠️</span><span><strong>Important:</strong> Yeh app educational guidance deta hai. Funding guaranteed nahi hai. Har stage ke apne requirements aur risks hain — carefully decide karo.</span></div>
    <div class="readiness"><strong>Funding Readiness: <span id="rPct">${readiness()}%</span></strong>
      <div class="bar"><span id="rBar" style="width:${readiness()}%"></span></div></div>
    <h2 class="section-title">Funding Journey</h2>
    <div class="timeline">
      ${FUNDING.map((s, si) => `
        <div class="stage"><div class="sico">${s.icon}</div><div>
          <h4>${esc(s.name)}</h4><span class="amount">${esc(s.range)}</span>
          <p>${esc(s.desc)}</p>
          <div class="elig-label">ELIGIBILITY</div>
          <div class="elig">${s.elig.map((e, ei) => {
            const k = si + "-" + ei;
            return `<label><input type="checkbox" data-elig="${k}" ${state.elig[k] ? "checked" : ""}/> ${esc(e)}</label>`;
          }).join("")}</div>
        </div></div>`).join("")}
    </div>`;
}

function roadmap() {
  view.innerHTML = `
    <h1 class="page-title">🗺️ Roadmap</h1>
    <p class="page-sub">Step-by-step apna startup aage badhao. Complete hone par tick karo.</p>
    <div class="steps">
      ${ROADMAP.map(([t, d], i) => `
        <label class="step ${state.roadmap.includes(i) ? "done" : ""}">
          <input type="checkbox" data-step="${i}" ${state.roadmap.includes(i) ? "checked" : ""}/>
          <div><h4>${i + 1}. ${esc(t)}</h4><p>${esc(d)}</p></div>
        </label>`).join("")}
    </div>`;
}

/* ---------- router ---------- */
const routes = { dashboard, ideas, funding, roadmap };
function route() {
  const name = (location.hash.replace("#/", "") || "dashboard");
  (routes[name] || dashboard)();
  document.querySelectorAll(".drawer a").forEach((a) => a.classList.toggle("active", a.dataset.route === name));
  closeDrawer(); window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);

/* ---------- drawer & modal ---------- */
function closeDrawer() { $("#drawer").classList.remove("open"); $("#overlay").classList.remove("show"); }
$("#menuBtn").addEventListener("click", () => { $("#drawer").classList.toggle("open"); $("#overlay").classList.toggle("show"); });
$("#overlay").addEventListener("click", closeDrawer);

function openModal(i) {
  $("#modalBody").innerHTML = `
    <div style="font-size:2.4rem">${i.emoji}</div><h3>${esc(i.title)}</h3>
    <div class="tags"><span class="tag">${esc(i.cat)}</span><span class="tag diff">${esc(i.diff)}</span></div>
    <p class="desc">${esc(i.desc)}</p>
    <div class="meta"><span>👥 ${esc(i.audience)}</span><span>₹ ${esc(i.model)}</span></div>
    <strong>Shuru kaise karein:</strong><ul>${i.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>`;
  $("#modal").classList.remove("hidden");
}
$("#modalClose").addEventListener("click", () => $("#modal").classList.add("hidden"));
$("#modal").addEventListener("click", (e) => { if (e.target.id === "modal") $("#modal").classList.add("hidden"); });

/* ---------- events ---------- */
view.addEventListener("click", (e) => {
  const cat = e.target.closest("[data-cat]");
  if (cat) { state.category = cat.dataset.cat; ideas(); return; }
  const save = e.target.closest("[data-save]");
  if (save) {
    const id = +save.dataset.save;
    const was = state.saved.includes(id);
    state.saved = was ? state.saved.filter((x) => x !== id) : [...state.saved, id];
    store.set("saved", state.saved); renderGrid();
    toast(was ? "Idea remove ho gaya" : "Idea save ho gaya ✓"); return;
  }
  const det = e.target.closest("[data-details]");
  if (det) openModal(IDEAS.find((i) => i.id === +det.dataset.details));
});

view.addEventListener("input", (e) => {
  if (e.target.id === "q") { state.query = e.target.value; renderGrid(); }
});

view.addEventListener("change", (e) => {
  const el = e.target;
  if (el.dataset.elig) {
    state.elig[el.dataset.elig] = el.checked; store.set("elig", state.elig);
    $("#rPct").textContent = readiness() + "%"; $("#rBar").style.width = readiness() + "%";
  }
  if (el.dataset.step !== undefined) {
    const i = +el.dataset.step;
    state.roadmap = el.checked ? [...state.roadmap, i] : state.roadmap.filter((x) => x !== i);
    store.set("roadmap", state.roadmap); roadmap();
  }
});

route();
