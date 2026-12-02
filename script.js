"use strict";
/* Startup Bana v2 — vanilla JS, hash routing, localStorage (demo login) */

/* =============== DATA =============== */
const IDEAS = [
  { id: 1, e: "🤖", t: "AI Study Assistant", c: "EdTech", d: "Medium",
    desc: "Students ko personalised study plans aur doubt-solving nahi mil paate.",
    aud: "School & college students (Class 8-12, UG)", model: "Freemium + Premium Subscription", cost: "₹1L - ₹3L",
    steps: ["Ek subject (jaise Maths) se shuru karo", "Chhota MVP: doubt-solving chatbot", "50 students se feedback lo", "Premium plan: study planner + test series"] },
  { id: 2, e: "👕", t: "Sustainable Fashion Brand", c: "Fashion", d: "Medium",
    desc: "Fast fashion se environment ko bahut nuksaan ho raha hai.",
    aud: "Eco-conscious youth (18-35 years)", model: "Direct-to-Consumer (D2C)", cost: "₹1.5L - ₹5L",
    steps: ["Organic/recycled fabric suppliers dhundo", "10-15 products ka chhota collection", "Instagram + website se pre-orders", "Repeat customers ke liye community banao"] },
  { id: 3, e: "📣", t: "Local Business Marketing Studio", c: "Marketing", d: "Easy",
    desc: "Chhote dukandaar ke paas social media aur ads ke liye time aur skill nahi hai.",
    aud: "Local shops, cafes, clinics", model: "Monthly retainer packages", cost: "₹20K - ₹80K",
    steps: ["5 local businesses ke saath free pilot", "Case study banao", "Fixed-price packages launch karo", "Freelancers ki team banao"] },
  { id: 4, e: "🤝", t: "Neighbourhood Skill Community", c: "Community", d: "Easy",
    desc: "Log apne area mein skills sikhne-sikhane ke liye platform dhundte hain.",
    aud: "Housewives, students, retirees", model: "Event fees + membership", cost: "₹10K - ₹50K",
    steps: ["WhatsApp group se shuru karo", "Weekend workshops host karo", "Local trainers ko onboard karo", "App ya website launch karo"] },
  { id: 5, e: "♻️", t: "Waste-to-Product Startup", c: "Cleantech", d: "Hard",
    desc: "Plastic aur kapde ka kachra recycle hokar useful products ban sakta hai.",
    aud: "Eco brands, corporates, households", model: "B2B supply + retail products", cost: "₹5L - ₹15L",
    steps: ["Ek waste type chuno (jaise plastic bottles)", "Collection partners fix karo", "Prototype product banao", "Corporates ko CSR ke liye pitch karo"] },
  { id: 6, e: "🍱", t: "Healthy Tiffin Service", c: "FoodTech", d: "Medium",
    desc: "Office aur hostel walon ko ghar jaisa healthy khana time par nahi milta.",
    aud: "Working professionals, hostel students", model: "Weekly/monthly subscription", cost: "₹50K - ₹2L",
    steps: ["Ek area aur 20 customers se shuru karo", "Fixed weekly menu banao", "Home chefs ya cloud kitchen se partner karo", "Delivery routes optimize karo"] },
  { id: 7, e: "📚", t: "Govt Exam Online Coaching", c: "EdTech", d: "Easy",
    desc: "Chhote shehron ke students ko sasti aur achhi exam preparation nahi milti.",
    aud: "Competitive exam aspirants (SSC, Banking, State exams)", model: "Course fees + test series", cost: "₹30K - ₹1L",
    steps: ["Ek exam chuno aur syllabus map karo", "YouTube par free classes se audience banao", "Paid test series launch karo", "Telegram/WhatsApp doubt group chalao"] },
  { id: 8, e: "🩺", t: "Village Telemedicine Kiosk", c: "HealthTech", d: "Hard",
    desc: "Gaon mein doctors tak pahunchna mushkil aur mehnga hai.",
    aud: "Rural families, ASHA workers", model: "Per-consultation fee + partnerships", cost: "₹5L - ₹20L",
    steps: ["Ek gaon mein pilot karo", "Licensed doctors ke saath tie-up", "Basic health check kit ke saath kiosk setup", "Local pharmacy se partnership"] },
  { id: 9, e: "🧘", t: "Online Yoga & Fitness Studio", c: "HealthTech", d: "Easy",
    desc: "Busy log ko ghar baithe guided fitness aur yoga chahiye.",
    aud: "Working professionals, homemakers, seniors", model: "Monthly membership + live classes", cost: "₹15K - ₹60K",
    steps: ["Ek niche chuno (weight loss, back pain, seniors)", "Zoom/Meet par 2 free batches", "Membership plan fix karo", "Recorded library banao"] },
  { id: 10, e: "🥬", t: "Farm-to-Home Vegetables", c: "AgriTech", d: "Medium",
    desc: "Kisan ko sahi daam nahi milta aur shehar mein fresh sabzi mehngi milti hai.",
    aud: "Urban families, apartment societies", model: "Weekly subscription boxes", cost: "₹1L - ₹4L",
    steps: ["2-3 local farmers se direct tie-up", "Ek society mein pilot (30 families)", "Pre-order + next-day delivery model", "Cold storage aur packaging improve karo"] },
  { id: 11, e: "🐄", t: "Organic Fertilizer Unit", c: "AgriTech", d: "Medium",
    desc: "Rasayanik khaad se mitti kharab ho rahi hai; organic khaad ki demand badh rahi hai.",
    aud: "Farmers, nurseries, terrace gardeners", model: "Bulk sales + retail packs", cost: "₹2L - ₹8L",
    steps: ["Gaushala/dairy se raw material tie-up", "Small batch production aur lab test", "Nurseries ko sample do", "Online retail packs launch karo"] },
  { id: 12, e: "🧳", t: "Budget Group Travel Tours", c: "Travel", d: "Easy",
    desc: "College students aur young professionals ko sasti, safe group trips chahiye.",
    aud: "College students, 20-35 age travellers", model: "Per-person trip package margin", cost: "₹20K - ₹1L",
    steps: ["Ek destination aur 15-seat trip plan karo", "Instagram par trip announce karo", "Verified hotels/transport se tie-up", "Reviews aur repeat trips par focus"] },
  { id: 13, e: "🏡", t: "Heritage Homestay Network", c: "Travel", d: "Medium",
    desc: "Tourists ko local culture wale authentic stays chahiye, aur ghar-maalik ko extra income.",
    aud: "Domestic & foreign tourists, local hosts", model: "Booking commission", cost: "₹1L - ₹4L",
    steps: ["5 homestays onboard karo", "Photos + listing website banao", "Local experiences add karo (food, craft)", "Travel bloggers se collab"] },
  { id: 14, e: "🛍️", t: "Thrift & Second-hand Clothes Store", c: "Fashion", d: "Easy",
    desc: "Log branded kapde sasti keemat par chahte hain aur purane kapde waste ho jaate hain.",
    aud: "Students, young professionals", model: "Resale margin via Instagram/website", cost: "₹15K - ₹70K",
    steps: ["Friends/family se kapde collect karo", "Achhi photos aur sizing details", "Instagram page par weekly drops", "Quality check aur return policy rakho"] },
  { id: 15, e: "🎬", t: "Short-Video Content Agency", c: "Marketing", d: "Easy",
    desc: "Brands ko Reels/Shorts banane wali team chahiye par in-house banana mehnga hai.",
    aud: "D2C brands, restaurants, coaches", model: "Per-video packages + monthly retainers", cost: "₹25K - ₹1L",
    steps: ["3 sample videos free mein banao", "Portfolio page aur Instagram profile", "5 local brands ko pitch karo", "Editors aur creators ki team banao"] },
  { id: 16, e: "☀️", t: "Solar Rooftop Installation", c: "Cleantech", d: "Hard",
    desc: "Bijli ke bill badh rahe hain aur solar ke baare mein trusted local installer kam hain.",
    aud: "Homes, small factories, schools", model: "Installation + maintenance contracts", cost: "₹5L - ₹25L",
    steps: ["Certified installer ke saath tie-up", "Free site survey offer karo", "Subsidy paperwork mein madad do", "AMC (maintenance) plans bechho"] },
  { id: 17, e: "🔧", t: "Home Services Booking App", c: "Services", d: "Hard",
    desc: "Plumber, electrician aur cleaner dhundna time-taking aur unreliable hota hai.",
    aud: "Urban households, PG/hostel owners", model: "Commission per booking", cost: "₹3L - ₹12L",
    steps: ["Ek shehar aur 2 services se shuru karo", "20-30 verified workers onboard karo", "WhatsApp booking se MVP", "App aur ratings system add karo"] },
  { id: 18, e: "🥭", t: "Home-style Pickle & Snacks Brand", c: "FoodTech", d: "Easy",
    desc: "Packaged snacks mein ghar jaisa swaad aur trust kam milta hai.",
    aud: "Families, NRIs, gift buyers", model: "Online + local store sales", cost: "₹20K - ₹80K",
    steps: ["2-3 best recipes final karo", "FSSAI registration lo", "Label aur packaging design", "Amazon/Instagram par launch"] }
];
const CATEGORIES = ["All", ...new Set(IDEAS.map((i) => i.c))];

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
  ["Competitors study karo", "Kaun already yeh kar raha hai? Aap alag kya dete ho?"],
  ["Business model likho", "Kamayi kaise hogi, cost kitni aayegi — simple 1-page plan."],
  ["Budget tayyar karo", "Budget Calculator se startup cost aur 6 mahine ka kharcha nikalo."],
  ["MVP banao", "Sabse chhota version jo real problem solve kare."],
  ["Pehle customers pao", "10 paying ya active users ka target rakho."],
  ["Legal & registration", "Business registration, GST (agar zaroori ho) aur bank account setup."],
  ["Funding ke liye ready ho", "Pitch deck, financials aur traction numbers tayyar karo."]
];

const SCHEMES = [
  { n: "Startup India (DPIIT Recognition)", w: "Naye startups jo innovation par based hon",
    b: "Recognition ke baad tax benefits, easier compliance aur funding access mil sakta hai.", u: "https://www.startupindia.gov.in" },
  { n: "MUDRA Yojana (PMMY)", w: "Chhote business aur micro enterprises",
    b: "Bina collateral loans — Shishu, Kishor aur Tarun categories mein.", u: "https://www.mudra.org.in" },
  { n: "Stand-Up India", w: "SC/ST aur women entrepreneurs (new enterprise)",
    b: "Bank loans ka support manufacturing, services ya trading enterprise shuru karne ke liye.", u: "https://www.standupmitra.in" },
  { n: "PMEGP", w: "Naye micro enterprises (khaas kar manufacturing/services)",
    b: "Subsidy-linked credit support KVIC ke through.", u: "https://www.kviconline.gov.in" },
  { n: "Atal Innovation Mission (AIM)", w: "Innovators, students, early-stage startups",
    b: "Atal Incubation Centres aur innovation programs ke through mentoring aur support.", u: "https://aim.gov.in" },
  { n: "CGTMSE", w: "MSME borrowers",
    b: "Credit guarantee cover jisse collateral-free loan milna aasan ho sakta hai.", u: "https://www.cgtmse.in" },
  { n: "iStart Rajasthan", w: "Rajasthan ke startups aur founders",
    b: "State government ka startup program — support, networking aur schemes.", u: "https://istart.rajasthan.gov.in" }
];

const TIPS = [
  "Idea se pehle problem dhundo. 10 logon se poochho: 'Aap yeh problem kaise solve karte ho?'",
  "Perfect product ka wait mat karo. Chhota MVP banao aur real users se seekho.",
  "Paise ginte raho. Har mahine ka kharcha aur kamayi likhne ki aadat daalo.",
  "Pehle 10 customers khud dhundo. Scale baad mein hota hai.",
  "Co-founder ya mentor se baat karo. Akele sab karna thaka deta hai.",
  "Legal basics (registration, GST, agreements) shuru mein hi clear rakho.",
  "Customer ki feedback sabse sasta market research hai.",
  "Chhoti jeet celebrate karo. Pehla customer bhi ek milestone hai."
];

const DEFAULT_BUDGET = [
  { name: "Product / MVP development", amount: 40000 },
  { name: "Marketing & branding", amount: 25000 },
  { name: "Registration & legal", amount: 10000 },
  { name: "Tools & software", amount: 15000 },
  { name: "Working capital", amount: 30000 }
];
const defaultData = () => ({
  saved: [], roadmap: [], elig: {},
  budget: DEFAULT_BUDGET.map((x) => ({ ...x })),
  plan: { name: "", problem: "", customer: "", solution: "", revenue: "", goal: 50000, price: 500 }
});

/* =============== HELPERS =============== */
const $ = (s, el = document) => el.querySelector(s);
const view = $("#view");
const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const LS = {
  get(k, f) { try { const v = localStorage.getItem("sb_" + k); return v ? JSON.parse(v) : f; } catch { return f; } },
  set(k, v) { try { localStorage.setItem("sb_" + k, JSON.stringify(v)); } catch {} },
  del(k) { try { localStorage.removeItem("sb_" + k); } catch {} }
};
const trim = (n) => String(+n.toFixed(2));
const compact = (n) => n >= 1e7 ? "₹" + trim(n / 1e7) + "Cr" : n >= 1e5 ? "₹" + trim(n / 1e5) + "L" : n >= 1e3 ? "₹" + trim(n / 1e3) + "K" : "₹" + n;
const inr = (n) => "₹" + Number(n).toLocaleString("en-IN");

function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 2000);
}
async function hash(s) {
  try {
    const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
    return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
  } catch { return btoa(unescape(encodeURIComponent(s))); }
}

/* =============== STATE =============== */
let email = null;   // current session
let D = defaultData();
const ui = { cat: "All", q: "", diff: "All", savedOnly: false };

const users = () => LS.get("users", {});
const userName = () => email === "guest" ? "Guest" : (users()[email]?.name || "Founder");
const save = () => LS.set("data_" + email, D);
const budgetTotal = () => D.budget.reduce((n, x) => n + (+x.amount || 0), 0);
function readiness() {
  const total = FUNDING.reduce((n, s) => n + s.elig.length, 0);
  return Math.round((Object.values(D.elig).filter(Boolean).length / total) * 100);
}
const roadmapPct = () => Math.round((D.roadmap.length / ROADMAP.length) * 100);

/* =============== THEME =============== */
function applyTheme() { document.documentElement.dataset.theme = LS.get("theme", "light"); }
applyTheme();

/* =============== AUTH =============== */
let mode = "login";
const authErr = (m) => { $("#authErr").textContent = m || ""; };

document.querySelectorAll(".tab").forEach((tab) => tab.addEventListener("click", () => {
  mode = tab.dataset.tab;
  document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t === tab));
  $("#nameRow").classList.toggle("hidden", mode !== "signup");
  $("#authSubmit").textContent = mode === "signup" ? "Account banao" : "Login";
  $("#fPass").autocomplete = mode === "signup" ? "new-password" : "current-password";
  authErr("");
}));
$("#togglePw").addEventListener("click", () => {
  const p = $("#fPass"); p.type = p.type === "password" ? "text" : "password";
});
$("#authForm").addEventListener("submit", async (e) => {
  e.preventDefault(); authErr("");
  const mail = $("#fEmail").value.trim().toLowerCase();
  const pass = $("#fPass").value;
  const name = $("#fName").value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) return authErr("Sahi email daalo.");
  if (pass.length < 6) return authErr("Password kam se kam 6 characters ka rakho.");
  const all = users();
  if (mode === "signup") {
    if (!name) return authErr("Apna naam daalo.");
    if (all[mail]) return authErr("Yeh email pehle se registered hai. Login karo.");
    all[mail] = { name, hash: await hash(pass) };
    LS.set("users", all);
  } else {
    const u = all[mail];
    if (!u || u.hash !== await hash(pass)) return authErr("Email ya password galat hai.");
  }
  startSession(mail);
});
$("#guestBtn").addEventListener("click", () => startSession("guest"));

function startSession(mail) {
  LS.set("session", mail);
  $("#authForm").reset();
  boot();
}
function logout() {
  LS.del("session"); email = null;
  location.hash = "";
  boot();
}

/* =============== BOOT =============== */
function boot() {
  email = LS.get("session", null);
  const loggedIn = !!email && (email === "guest" || users()[email]);
  if (!loggedIn) {
    email = null;
    $("#auth").classList.remove("hidden");
    $("#app").classList.add("hidden");
    return;
  }
  D = { ...defaultData(), ...LS.get("data_" + email, {}) };
  $("#auth").classList.add("hidden");
  $("#app").classList.remove("hidden");
  $("#pName").textContent = userName();
  $("#avatar").textContent = userName().charAt(0).toUpperCase();
  route();
}

/* =============== VIEWS =============== */
function dashboard() {
  const savedIdeas = IDEAS.filter((i) => D.saved.includes(i.id)).slice(0, 4);
  const tip = TIPS[new Date().getDate() % TIPS.length];
  view.innerHTML = `
    <section class="hero">
      <h2>Welcome Back, ${esc(userName())}! 🚀</h2>
      <p>Chalo, aaj apne startup ko ek step aage le jaate hain.</p>
      <div class="actions">
        <a class="btn btn-orange" href="#/ideas">💡 Naye Ideas Dekho</a>
        <a class="btn btn-dark" href="#/roadmap">Roadmap Banao</a>
      </div>
    </section>
    <section class="stats">
      <div class="stat"><div class="ico">🔖</div><div class="num">${D.saved.length}</div><div class="lbl">Saved Startup Ideas</div></div>
      <div class="stat"><div class="ico">🛡️</div><div class="num">${readiness()}%</div><div class="lbl">Funding Readiness</div></div>
      <div class="stat"><div class="ico">₹</div><div class="num">${compact(budgetTotal())}</div><div class="lbl">Estimated Startup Cost</div></div>
      <div class="stat"><div class="ico">🎯</div><div class="num">${compact(+D.plan.goal || 0)}</div><div class="lbl">Monthly Revenue Goal</div></div>
      <div class="stat"><div class="ico">🗺️</div><div class="num">${roadmapPct()}%</div><div class="lbl">Roadmap Progress</div></div>
    </section>
    <section class="two-col">
      <div class="panel"><h3>💬 Aaj ka tip</h3><p>${esc(tip)}</p></div>
      <div class="panel"><h3>⚡ Quick Actions</h3>
        <div class="quick">
          <a href="#/budget">🧮 Budget</a><a href="#/plan">📝 Plan</a>
          <a href="#/funding">💰 Funding</a><a href="#/schemes">🏛️ Schemes</a>
        </div>
      </div>
      <div class="panel"><h3>🔖 Saved Ideas</h3>
        ${savedIdeas.length ? savedIdeas.map((i) => `<div class="list-row"><span>${i.e}</span><span>${esc(i.t)}</span></div>`).join("")
          : `<p>Abhi koi idea save nahi kiya. <a href="#/ideas" style="color:var(--purple);font-weight:600">Ideas dekho →</a></p>`}
      </div>
    </section>`;
}

function ideaCard(i) {
  const s = D.saved.includes(i.id);
  return `
    <article class="card">
      <div class="top"><span class="emoji">${i.e}</span>
        <button class="bookmark ${s ? "saved" : ""}" data-save="${i.id}" aria-label="Save">${s ? "🔖" : "🏷️"}</button></div>
      <h3>${esc(i.t)}</h3>
      <div class="tags"><span class="tag">${esc(i.c)}</span><span class="tag diff">${esc(i.d)}</span></div>
      <p class="desc">${esc(i.desc)}</p>
      <div class="meta"><span>👥 ${esc(i.aud)}</span><span>₹ ${esc(i.model)}</span><span>💼 Start cost: ${esc(i.cost)}</span></div>
      <div class="btns">
        <button class="btn btn-outline" data-details="${i.id}">Details Dekho</button>
        <button class="btn btn-orange" data-save="${i.id}">${s ? "Saved ✓" : "Save Idea"}</button>
      </div>
    </article>`;
}
function ideas() {
  view.innerHTML = `
    <h1 class="page-title">💡 Startup Ideas</h1>
    <p class="page-sub">Ready-made ideas se inspiration lo aur apna startup shuru karo.</p>
    <div class="search-row">
      <label class="search">🔍 <input id="q" placeholder="Idea search karo... (e.g. AI)" value="${esc(ui.q)}" /></label>
      <select id="diffSel" class="select">
        ${["All", "Easy", "Medium", "Hard"].map((d) => `<option value="${d}" ${ui.diff === d ? "selected" : ""}>${d === "All" ? "Sab difficulty" : d}</option>`).join("")}
      </select>
      <button class="chip ${ui.savedOnly ? "active" : ""}" id="savedOnly">🔖 Saved</button>
    </div>
    <div class="chips">${CATEGORIES.map((c) => `<button class="chip ${c === ui.cat ? "active" : ""}" data-cat="${c}">${c}</button>`).join("")}</div>
    <p class="count" id="count"></p>
    <div class="grid" id="grid"></div>`;
  renderGrid();
}
function renderGrid() {
  const q = ui.q.trim().toLowerCase();
  const list = IDEAS.filter((i) =>
    (ui.cat === "All" || i.c === ui.cat) &&
    (ui.diff === "All" || i.d === ui.diff) &&
    (!ui.savedOnly || D.saved.includes(i.id)) &&
    (!q || (i.t + " " + i.desc + " " + i.c).toLowerCase().includes(q)));
  $("#count").textContent = list.length + " ideas mile";
  $("#grid").innerHTML = list.length ? list.map(ideaCard).join("") : `<p class="empty">Koi idea nahi mila. Filter ya keyword badal ke dekho.</p>`;
}

function roadmap() {
  view.innerHTML = `
    <h1 class="page-title">🗺️ Roadmap</h1>
    <p class="page-sub">Step-by-step apna startup aage badhao. Complete hone par tick karo.</p>
    <div class="readiness"><strong>Progress: ${roadmapPct()}%</strong>
      <div class="bar"><span style="width:${roadmapPct()}%"></span></div></div>
    <div class="steps">
      ${ROADMAP.map(([t, d], i) => `
        <label class="step ${D.roadmap.includes(i) ? "done" : ""}">
          <input type="checkbox" data-step="${i}" ${D.roadmap.includes(i) ? "checked" : ""} />
          <div><h4>${i + 1}. ${esc(t)}</h4><p>${esc(d)}</p></div>
        </label>`).join("")}
    </div>`;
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
            return `<label><input type="checkbox" data-elig="${k}" ${D.elig[k] ? "checked" : ""} /> ${esc(e)}</label>`;
          }).join("")}</div>
        </div></div>`).join("")}
    </div>`;
}

function schemes() {
  view.innerHTML = `
    <h1 class="page-title">🏛️ Govt Schemes</h1>
    <p class="page-sub">India mein startups ke liye kuch popular schemes aur programs.</p>
    <div class="warning"><span>⚠️</span><span><strong>Dhyan do:</strong> Eligibility, limits aur rules badalte rehte hain. Apply karne se pehle official website par latest details zaroor verify karo.</span></div>
    <div class="grid">
      ${SCHEMES.map((s) => `
        <article class="card scheme">
          <h3>${esc(s.n)}</h3>
          <div class="meta"><span>👥 ${esc(s.w)}</span></div>
          <p class="desc">${esc(s.b)}</p>
          <a class="link" href="${esc(s.u)}" target="_blank" rel="noopener noreferrer">Official site kholo →</a>
        </article>`).join("")}
    </div>`;
}

function budget() {
  const t = budgetTotal();
  view.innerHTML = `
    <h1 class="page-title">🧮 Budget Calculator</h1>
    <p class="page-sub">Startup ka estimated cost nikalo. Items edit, add ya delete kar sakte ho.</p>
    <div class="two-col">
      <div class="panel">
        <h3>Cost Items</h3>
        ${D.budget.map((x, i) => `
          <div class="row"><span class="name">${esc(x.name)}</span>
            <input type="number" min="0" step="500" value="${+x.amount || 0}" data-amt="${i}" aria-label="${esc(x.name)} amount" />
            <button class="del" data-del="${i}" aria-label="Delete">🗑️</button></div>`).join("") || `<p>Koi item nahi hai. Neeche se add karo.</p>`}
        <div class="add-row">
          <input id="bName" placeholder="Item ka naam" maxlength="60" />
          <input id="bAmt" type="number" min="0" placeholder="Amount (₹)" />
          <button class="btn btn-orange" id="addItem">+ Add</button>
        </div>
        <div class="total"><span>Total</span><span>${inr(t)}</span></div>
      </div>
      <div class="panel">
        <h3>Quick Insights</h3>
        <p>Total startup cost</p><div class="big">${compact(t)}</div>
        <p style="margin-top:12px">Agar mahine ka kharcha ${inr(Math.round(t / 6))} ho, to yeh budget lagbhag <strong>6 mahine</strong> chalega.</p>
        <p style="margin-top:12px">Tip: Total mein 10-15% emergency buffer alag se rakho.</p>
        <button class="btn btn-ghost" id="resetBudget" style="margin-top:14px">Default budget wapas lao</button>
      </div>
    </div>`;
}

function plan() {
  const p = D.plan;
  const need = p.price > 0 ? Math.ceil(p.goal / p.price) : 0;
  const f = (key, label, ph, wide, area) => `
    <label class="field ${wide ? "wide" : ""}">${label}
      ${area ? `<textarea data-plan="${key}" placeholder="${ph}" maxlength="500">${esc(p[key])}</textarea>`
             : `<input data-plan="${key}" placeholder="${ph}" maxlength="120" value="${esc(p[key])}" />`}
    </label>`;
  view.innerHTML = `
    <h1 class="page-title">📝 Business Plan</h1>
    <p class="page-sub">Apne idea ko 1-page plan mein likho. Sab kuch automatically save hota hai.</p>
    <div class="two-col">
      <div class="panel"><div class="form-grid">
        ${f("name", "Startup ka naam", "Jaise: PadhaiBuddy", true)}
        ${f("problem", "Problem kya hai?", "Kis ko kya dikkat hai?", true, true)}
        ${f("customer", "Target customer", "Kaun aapka customer hoga?", false, true)}
        ${f("solution", "Aapka solution", "Aap problem kaise solve karoge?", false, true)}
        ${f("revenue", "Kamayi kaise hogi?", "Subscription, commission, product sales...", true)}
        <label class="field">Monthly revenue goal (₹)
          <input type="number" min="0" data-plan="goal" value="${+p.goal || 0}" /></label>
        <label class="field">Average price per customer (₹)
          <input type="number" min="0" data-plan="price" value="${+p.price || 0}" /></label>
      </div></div>
      <div class="panel">
        <h3>Goal Calculator</h3>
        <p>Goal tak pahunchne ke liye chahiye:</p>
        <div class="big"><span id="need">${need}</span> customers/mahina</div>
        <p style="margin-top:12px">Total startup cost: <strong>${inr(budgetTotal())}</strong></p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px">
          <button class="btn btn-orange" id="copyPlan">📋 Summary copy karo</button>
          <a class="btn btn-ghost" href="#/budget">Budget dekho</a>
        </div>
      </div>
    </div>`;
}
function planSummary() {
  const p = D.plan;
  return [
    `STARTUP: ${p.name || "-"}`, `PROBLEM: ${p.problem || "-"}`, `CUSTOMER: ${p.customer || "-"}`,
    `SOLUTION: ${p.solution || "-"}`, `REVENUE MODEL: ${p.revenue || "-"}`,
    `MONTHLY GOAL: ${inr(p.goal)} (avg price ${inr(p.price)})`, `STARTUP COST: ${inr(budgetTotal())}`
  ].join("\n");
}

function profile() {
  const dark = LS.get("theme", "light") === "dark";
  view.innerHTML = `
    <h1 class="page-title">👤 Profile & Settings</h1>
    <p class="page-sub">${email === "guest" ? "Aap Guest mode mein ho. Account banao taaki data alag save rahe." : esc(email)}</p>
    <div class="panel">
      ${email !== "guest" ? `
      <div class="settings-row"><div><strong>Naam</strong></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <input id="nameInput" class="select" value="${esc(userName())}" maxlength="40" />
          <button class="btn btn-orange" id="saveName">Save</button></div></div>` : ""}
      <div class="settings-row"><div><strong>Dark mode</strong><br><small style="color:var(--muted)">Raat ke liye aankhon ko aaram</small></div>
        <button class="btn btn-ghost" id="themeBtn">${dark ? "☀️ Light karo" : "🌙 Dark karo"}</button></div>
      <div class="settings-row"><div><strong>Mera data reset karo</strong><br><small style="color:var(--muted)">Saved ideas, budget, plan sab default ho jayega</small></div>
        <button class="btn btn-danger" id="resetData">Reset</button></div>
      ${email !== "guest" ? `
      <div class="settings-row"><div><strong>Account delete karo</strong><br><small style="color:var(--muted)">Account aur uska data hamesha ke liye hat jayega</small></div>
        <button class="btn btn-danger" id="deleteAcc">Delete</button></div>` : ""}
      <div class="settings-row"><div><strong>Logout</strong></div>
        <button class="btn btn-outline" id="logoutBtn">Logout</button></div>
    </div>`;
}

/* =============== ROUTER =============== */
const routes = { dashboard, ideas, roadmap, funding, schemes, budget, plan, profile };
function route() {
  if (!email) return;
  const name = location.hash.replace("#/", "") || "dashboard";
  (routes[name] || dashboard)();
  document.querySelectorAll(".drawer a").forEach((a) => a.classList.toggle("active", a.dataset.route === name));
  closeDrawer();
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);

/* =============== DRAWER / MODAL / BELL =============== */
function closeDrawer() { $("#drawer").classList.remove("open"); $("#overlay").classList.remove("show"); }
$("#menuBtn").addEventListener("click", () => { $("#drawer").classList.toggle("open"); $("#overlay").classList.toggle("show"); });
$("#overlay").addEventListener("click", closeDrawer);
$("#bellBtn").addEventListener("click", () => {
  $("#modalBody").innerHTML = `<div style="font-size:2.2rem">💡</div><h3>Founder Tip</h3><p style="color:var(--body-text)">${esc(TIPS[Math.floor(Math.random() * TIPS.length)])}</p>`;
  $("#modal").classList.remove("hidden");
});
const closeModal = () => $("#modal").classList.add("hidden");
$("#modalClose").addEventListener("click", closeModal);
$("#modal").addEventListener("click", (e) => { if (e.target.id === "modal") closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

function openIdea(i) {
  $("#modalBody").innerHTML = `
    <div style="font-size:2.4rem">${i.e}</div><h3>${esc(i.t)}</h3>
    <div class="tags"><span class="tag">${esc(i.c)}</span><span class="tag diff">${esc(i.d)}</span></div>
    <p class="desc" style="color:var(--body-text)">${esc(i.desc)}</p>
    <div class="meta"><span>👥 ${esc(i.aud)}</span><span>₹ ${esc(i.model)}</span><span>💼 Start cost: ${esc(i.cost)}</span></div>
    <strong>Shuru kaise karein:</strong>
    <ul>${i.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
    <button class="btn btn-orange full" data-use="${i.id}">📝 Is idea ko business plan mein use karo</button>`;
  $("#modal").classList.remove("hidden");
}
$("#modalBody").addEventListener("click", (e) => {
  const b = e.target.closest("[data-use]");
  if (!b) return;
  const i = IDEAS.find((x) => x.id === +b.dataset.use);
  D.plan.name = i.t; D.plan.problem = i.desc; D.plan.customer = i.aud; D.plan.revenue = i.model;
  save(); closeModal(); location.hash = "#/plan"; toast("Idea plan mein add ho gaya ✓");
});

/* =============== EVENTS (delegated) =============== */
view.addEventListener("click", async (e) => {
  const t = e.target;
  let el;
  if ((el = t.closest("[data-cat]"))) { ui.cat = el.dataset.cat;
