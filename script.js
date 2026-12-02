/* Startup Bana — Vanilla JS SPA with Auth, Founder Profile, Pitch Notes & LocalStorage */

const DEFAULT_IDEAS = [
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
    elig: ["Apni savings ready honi chahiye", "Risk lene ki willingness", "Lean operations plan"] },
  { icon: "👨‍👩‍👧", name: "Friends & Family", range: "₹2L - ₹10L",
    desc: "Doston aur family se chote investments lo. Formal paperwork zaroori hai taaki future mein misunderstandings na hon.",
    elig: ["Clear business plan", "Legal agreement", "Honest risk disclosure"] },
  { icon: "🏆", name: "Grants & Competitions", range: "₹1L - ₹25L",
    desc: "Government schemes (Startup India) aur competitions se non-dilutive funding mil sakti hai.",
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
  ["Legal & registration", "Business registration, Udyam/GST aur bank account setup."],
  ["Funding ke liye ready ho", "Pitch deck, financials aur traction numbers tayyar karo."]
];

/* ---------- STORAGE ---------- */
const store = {
  get(key, fallback) {
    try {
      const v = localStorage.getItem("sb_" + key);
      return v !== null ? JSON.parse(v) : fallback;
    } catch {
      return fallback;
    }
  },
  set(key, val) {
    try {
      localStorage.setItem("sb_" + key, JSON.stringify(val));
    } catch {}
  }
};

const rawUser = store.get("user", null);
const state = {
  user: rawUser && typeof rawUser === "object" ? rawUser : null,
  usersDB: Array.isArray(store.get("usersDB", [])) ? store.get("usersDB", []) : [],
  customIdeas: Array.isArray(store.get("customIdeas", [])) ? store.get("customIdeas", []) : [],
  saved: Array.isArray(store.get("saved", [])) ? store.get("saved", []) : [],
  roadmap: Array.isArray(store.get("roadmap", [])) ? store.get("roadmap", []) : [],
  elig: store.get("elig", {}) || {},
  goals: store.get("goals", { cost: "₹1.2L", revenue: "₹50K" }) || { cost: "₹1.2L", revenue: "₹50K" },
  pitch: store.get("pitch", { startupName: "", tagline: "", problem: "", solution: "", notes: "" }) || { startupName: "", tagline: "", problem: "", solution: "", notes: "" },
  category: "All",
  query: "",
  authMode: "login"
};

/* ---------- HELPERS ---------- */
const $ = (s, el = document) => el.querySelector(s);
const esc = (t) => String(t || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function allIdeas() {
  return [...state.customIdeas, ...DEFAULT_IDEAS];
}

function toast(msg) {
  const t = $("#toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove("show"), 2000);
}

function readiness() {
  const total = FUNDING.reduce((n, s) => n + s.elig.length, 0);
  const done = Object.values(state.elig).filter(Boolean).length;
  return total ? Math.round((done / total) * 100) : 0;
}

function updateHeaderUI() {
  if (!state.user) return;
  const name = state.user.name || "Founder";
  if ($("#headerName")) $("#headerName").textContent = name;
  if ($("#headerPlan")) $("#headerPlan").textContent = state.user.isGuest ? "Guest Mode" : (state.user.startup || "Founder Plan");
  if ($("#headerAvatar")) $("#headerAvatar").textContent = name.charAt(0).toUpperCase();
}

/* ---------- AUTHENTICATION LOGIC ---------- */
function checkAuth() {
  const authScreen = $("#authScreen");
  const appShell = $("#appShell");
  if (!authScreen || !appShell) return;

  if (state.user) {
    authScreen.classList.add("hidden");
    appShell.classList.remove("hidden");
    updateHeaderUI();
    route();
  } else {
    appShell.classList.add("hidden");
    authScreen.classList.remove("hidden");
  }
}

function setAuthMode(mode) {
  state.authMode = mode;
  $("#tabLogin")?.classList.toggle("active", mode === "login");
  $("#tabSignup")?.classList.toggle("active", mode === "signup");
  $("#nameGroup")?.classList.toggle("hidden", mode === "login");
  if ($("#authSubmit")) $("#authSubmit").textContent = mode === "login" ? "Login Karo" : "Account Banao";
}

$("#tabLogin")?.addEventListener("click", () => setAuthMode("login"));
$("#tabSignup")?.addEventListener("click", () => setAuthMode("signup"));

$("#togglePass")?.addEventListener("click", () => {
  const inp = $("#authPass");
  if (inp) inp.type = inp.type === "password" ? "text" : "password";
});

$("#fillDemo")?.addEventListener("click", () => {
  setAuthMode("login");
  if ($("#authEmail")) $("#authEmail").value = "founder@example.com";
  if ($("#authPass")) $("#authPass").value = "123456";
  toast("Demo details fill ho gayi!");
});

$("#forgotPass")?.addEventListener("click", () => {
  toast("Demo mode: 'Demo Account Fill Karo' par click karein ya naya Sign Up karein.");
});

$("#guestBtn")?.addEventListener("click", () => {
  state.user = {
    name: "Guest Founder",
    email: "guest@startupbana.in",
    startup: "My First Startup",
    role: "Solo Founder",
    city: "Jaipur, India",
    bio: "Naye ideas explore kar raha hoon.",
    isGuest: true
  };
  store.set("user", state.user);
  toast("Guest mode mein swagat hai! 🚀");
  checkAuth();
});

$("#authForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = ($("#authEmail")?.value || "").trim().toLowerCase();
  const pass = ($("#authPass")?.value || "").trim();
  const nameInput = ($("#authName")?.value || "").trim();

  if (state.authMode === "signup") {
    if (!nameInput) { toast("Apna naam zaroor likhein"); return; }
    const exists = state.usersDB.find((u) => u.email === email);
    if (exists) { toast("Yeh email pehle se registered hai, Login karein."); return; }

    const newUser = {
      name: nameInput,
      email,
      pass,
      startup: "",
      role: "Founder & CEO",
      city: "India",
      bio: "",
      isGuest: false
    };
    state.usersDB.push(newUser);
    store.set("usersDB", state.usersDB);
    state.user = newUser;
    store.set("user", state.user);
    toast("Account ban gaya! Welcome, " + nameInput + " 🎉");
    checkAuth();
  } else {
    if (email === "founder@example.com" && pass === "123456") {
      state.user = {
        name: "Aarav Sharma",
        email,
        startup: "NextGen Tech",
        role: "Co-Founder",
        city: "Bengaluru, India",
        bio: "Building scalable products for Bharat.",
        isGuest: false
      };
      store.set("user", state.user);
      toast("Welcome back, Aarav! 🚀");
      checkAuth();
      return;
    }

    const found = state.usersDB.find((u) => u.email === email && u.pass === pass);
    if (!found) {
      toast("Galat email ya password! Naya account banane ke liye Sign Up karein.");
      return;
    }
    state.user = found;
    store.set("user", state.user);
    toast("Login successful! 🚀");
    checkAuth();
  }
});

function logout() {
  state.user = null;
  try { localStorage.removeItem("sb_user"); } catch {}
  closeDrawer();
  $("#moreMenu")?.classList.add("hidden");
  toast("Logout ho gaya");
  checkAuth();
}

$("#logoutBtn")?.addEventListener("click", logout);
$("#drawerLogout")?.addEventListener("click", logout);

/* ---------- VIEWS ---------- */
function dashboard() {
  const view = $("#view");
  if (!view) return;
  const firstName = (state.user?.name || "Founder").split(" ")[0];
  const savedList = allIdeas().filter((i) => state.saved.includes(i.id));
  const roadPct = Math.round((state.roadmap.length / ROADMAP.length) * 100);

  view.innerHTML = `
    <section class="hero">
      <h2>Welcome Back, ${esc(firstName)}! 🚀</h2>
      <p>${state.user?.startup ? `Startup: <strong>${esc(state.user.startup)}</strong> — ` : ""}Chalo, aaj apne startup ko ek step aage le jaate hain.</p>
      <div class="actions">
        <a class="btn btn-orange" href="#/ideas">💡 Naye Ideas Dekho</a>
        <a class="btn btn-dark" href="#/roadmap">🗺️ Roadmap (${roadPct}%)</a>
        <a class="btn btn-dark" href="#/profile">👤 Founder Profile</a>
      </div>
    </section>

    <section class="stats">
      <div class="stat">
        <div class="ico green">🔖</div>
        <div class="num">${state.saved.length}</div>
        <div class="lbl">Saved Startup Ideas</div>
      </div>
      <div class="stat">
        <div class="ico orange">🛡️</div>
        <div class="num">${readiness()}%</div>
        <div class="lbl">Funding Readiness</div>
      </div>
      <div class="stat">
        <button class="edit-mini" data-edit-goal="cost">Edit</button>
        <div class="ico blue">₹</div>
        <div class="num">${esc(state.goals.cost)}</div>
        <div class="lbl">Estimated Startup Cost</div>
      </div>
      <div class="stat">
        <button class="edit-mini" data-edit-goal="revenue">Edit</button>
        <div class="ico teal">🎯</div>
        <div class="num">${esc(state.goals.revenue)}</div>
        <div class="lbl">Monthly Revenue Goal</div>
      </div>
    </section>

    <section class="dash-grid">
      <div class="panel">
        <h3>🔖 Aapke Saved Ideas <a href="#/ideas" style="font-size:0.8rem;color:var(--purple);">Sab dekho →</a></h3>
        <div class="mini-list">
          ${savedList.length ? savedList.map((i) => `
            <div class="mini-item">
              <span>${i.emoji} <strong>${esc(i.title)}</strong> <small style="color:var(--muted)">(${esc(i.cat)})</small></span>
              <button class="btn btn-outline" style="padding:5px 10px;font-size:0.78rem" data-details="${i.id}">Details</button>
            </div>
          `).join("") : `<p style="color:var(--muted);font-size:0.86rem;">Abhi tak koi idea save nahi kiya hai. Ideas page par jakar save karein!</p>`}
        </div>
      </div>

      <div class="panel">
        <h3>⚡ Quick Founder Checklist</h3>
        <div class="mini-list">
          <div class="mini-item"><span>👤 Founder Profile Setup</span><span>${state.user?.startup ? "✅" : "⏳"}</span></div>
          <div class="mini-item"><span>💡 Kam se kam 1 Idea Save</span><span>${state.saved.length > 0 ? "✅" : "⏳"}</span></div>
          <div class="mini-item"><span>🗺️ Roadmap Steps (${state.roadmap.length}/${ROADMAP.length})</span><span>${roadPct === 100 ? "✅" : "⏳"}</span></div>
          <div class="mini-item"><span>📝 Elevator Pitch Likha</span><span>${state.pitch.tagline ? "✅" : "⏳"}</span></div>
        </div>
      </div>
    </section>
  `;
}

function ideaCard(i) {
  const saved = state.saved.includes(i.id);
  return `
    <article class="card">
      <div class="top">
        <span class="emoji">${i.emoji}</span>
        <button class="bookmark ${saved ? "saved" : ""}" data-save="${i.id}" aria-label="Save idea">${saved ? "🔖" : "🏷️"}</button>
      </div>
      <h3>${esc(i.title)}</h3>
      <div class="tags">
        <span class="tag">${esc(i.cat)}</span>
        <span class="tag diff">${esc(i.diff)}</span>
        ${i.custom ? `<span class="tag" style="background:#ecfdf5;color:#047857;">My Idea</span>` : ""}
      </div>
      <p class="desc">${esc(i.desc)}</p>
      <div class="meta"><span>👥 ${esc(i.audience)}</span><span>₹ ${esc(i.model)}</span></div>
      <div class="btns">
        <button class="btn btn-outline" data-details="${i.id}">Details Dekho</button>
        <button class="btn btn-orange" data-save="${i.id}">${saved ? "Saved ✓" : "Save Idea"}</button>
      </div>
    </article>`;
}

function ideas() {
  const view = $("#view");
  if (!view) return;
  view.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">💡 Startup Ideas</h1>
        <p class="page-sub">Ready-made ideas se inspiration lo ya apna khud ka idea add karo.</p>
      </div>
      <button id="openAddIdea" class="btn btn-purple">+ Apna Idea Add Karo</button>
    </div>
    <div class="search-row">
      <label class="search">🔍 <input id="q" placeholder="Idea search karo... (e.g. AI)" value="${esc(state.query)}" /></label>
      <div class="chips">${CATEGORIES.map((c) => `<button class="chip ${c === state.category ? "active" : ""}" data-cat="${c}">${c}</button>`).join("")}</div>
    </div>
    <div class="grid" id="grid"></div>`;
  renderGrid();
}

function renderGrid() {
  const grid = $("#grid");
  if (!grid) return;
  const q = state.query.trim().toLowerCase();
  const list = allIdeas().filter((i) =>
    (state.category === "All" || i.cat === state.category) &&
    (!q || (i.title + i.desc + i.cat).toLowerCase().includes(q)));
  grid.innerHTML = list.length ? list.map(ideaCard).join("") : `<p class="empty">Koi idea nahi mila. Doosra keyword try karo.</p>`;
}

function funding() {
  const view = $("#view");
  if (!view) return;
  view.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">💰 Funding Zone</h1>
        <p class="page-sub">Funding journey samjho aur apni readiness check karo.</p>
      </div>
    </div>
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
  const view = $("#view");
  if (!view) return;
  view.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">🗺️ Startup Roadmap</h1>
        <p class="page-sub">Step-by-step apna startup aage badhao. Complete hone par tick karo.</p>
      </div>
    </div>
    <div class="steps">
      ${ROADMAP.map(([t, d], i) => `
        <label class="step ${state.roadmap.includes(i) ? "done" : ""}">
          <input type="checkbox" data-step="${i}" ${state.roadmap.includes(i) ? "checked" : ""}/>
          <div><h4>${i + 1}. ${esc(t)}</h4><p>${esc(d)}</p></div>
        </label>`).join("")}
    </div>`;
}

function pitch() {
  const view = $("#view");
  if (!view) return;
  const p = state.pitch;
  view.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">📝 Pitch & Startup Notes</h1>
        <p class="page-sub">Investors ya mentors ko samjhane ke liye apna 1-page pitch taiyaar karo.</p>
      </div>
    </div>
    <form id="pitchForm" class="panel">
      <div class="form-grid">
        <div class="form-group">
          <label>Startup Ka Naam</label>
          <input id="pName" value="${esc(p.startupName || state.user?.startup || "")}" placeholder="Jaise: KrishiMitra" />
        </div>
        <div class="form-group">
          <label>One-Line Tagline (Elevator Pitch)</label>
          <input id="pTag" value="${esc(p.tagline)}" placeholder="Jaise: Kisaano ke liye direct mandi app" />
        </div>
      </div>
      <div class="form-group">
        <label>Problem (Aap kya problem solve kar rahe hain?)</label>
        <textarea id="pProb" rows="3" placeholder="Customers ko abhi kya dikkat aa rahi hai...">${esc(p.problem)}</textarea>
      </div>
      <div class="form-group">
        <label>Solution (Aapka product kaise madad karega?)</label>
        <textarea id="pSol" rows="3" placeholder="Aapka solution unique kyun hai...">${esc(p.solution)}</textarea>
      </div>
      <div class="form-group">
        <label>Extra Notes / Customer Feedback</label>
        <textarea id="pNotes" rows="3" placeholder="Apne rough notes yahan likhein...">${esc(p.notes)}</textarea>
      </div>
      <button type="submit" class="btn btn-orange">💾 Pitch Save Karo</button>
    </form>
  `;
}

function profile() {
  const view = $("#view");
  if (!view) return;
  const u = state.user || {};
  const initial = (u.name || "F").charAt(0).toUpperCase();
  view.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">👤 Founder Profile</h1>
        <p class="page-sub">Apni founder identity aur startup details manage karein.</p>
      </div>
    </div>

    <div class="profile-layout">
      <div class="profile-card">
        <div class="big-avatar">${esc(initial)}</div>
        <h3>${esc(u.name || "Founder")}</h3>
        <p style="color:var(--muted);font-size:0.85rem;">${esc(u.email || "")}</p>
        <span class="badge-pill">${esc(u.role || "Founder")}</span>
        <p style="font-size:0.85rem;color:#4b5563;margin-bottom:14px;">${esc(u.bio || "Apne startup ke baare mein bio add karein.")}</p>
        <div style="font-size:0.8rem;color:var(--muted);border-top:1px solid var(--line);padding-top:12px;">
          📍 ${esc(u.city || "India")} • 🚀 ${esc(u.startup || "Stealth Mode")}
        </div>
      </div>

      <form id="profileForm" class="panel">
        <h3>Profile Details Edit Karein</h3>
        <div class="form-grid">
          <div class="form-group">
            <label>Poora Naam</label>
            <input id="profName" value="${esc(u.name || "")}" required />
          </div>
          <div class="form-group">
            <label>Role / Designation</label>
            <input id="profRole" value="${esc(u.role || "Founder & CEO")}" placeholder="Co-Founder / Tech Lead" />
          </div>
          <div class="form-group">
            <label>Startup Ka Naam</label>
            <input id="profStartup" value="${esc(u.startup || "")}" placeholder="Apne startup ka naam" />
          </div>
          <div class="form-group">
            <label>City / Location</label>
            <input id="profCity" value="${esc(u.city || "")}" placeholder="Jaise: Jaipur, Delhi, Pune" />
          </div>
        </div>
        <div class="form-group">
          <label>Skills (Comma se alag likhein)</label>
          <input id="profSkills" value="${esc(u.skills || "")}" placeholder="Jaise: Product, Coding, Marketing, Sales" />
        </div>
        <div class="form-group">
          <label>Founder Bio</label>
          <textarea id="profBio" rows="3" placeholder="Apne baare mein aur apne vision ke baare mein likhein...">${esc(u.bio || "")}</textarea>
        </div>
        <button type="submit" class="btn btn-purple">✅ Profile Update Karo</button>
      </form>
    </div>
  `;
}

/* ---------- ROUTER ---------- */
const routes = { dashboard, ideas, funding, roadmap, pitch, profile };
function route() {
  if (!state.user) return;
  try {
    const name = (location.hash.replace("#/", "") || "dashboard");
    (routes[name] || dashboard)();
    document.querySelectorAll(".drawer a").forEach((a) => a.classList.toggle("active", a.dataset.route === name));
    closeDrawer();
    window.scrollTo(0, 0);
  } catch (err) {
    console.error("Route error:", err);
    dashboard();
  }
}
window.addEventListener("hashchange", route);

/* ---------- DRAWER, DROPDOWNS & MODALS ---------- */
function closeDrawer() {
  $("#drawer")?.classList.remove("open");
  $("#overlay")?.classList.remove("show");
}
$("#menuBtn")?.addEventListener("click", () => {
  $("#drawer")?.classList.toggle("open");
  $("#overlay")?.classList.toggle("show");
});
$("#overlay")?.addEventListener("click", closeDrawer);

$("#notifBtn")?.addEventListener("click", (e) => {
  e.stopPropagation();
  $("#notifMenu")?.classList.toggle("hidden");
  $("#moreMenu")?.classList.add("hidden");
});
$("#moreBtn")?.addEventListener("click", (e) => {
  e.stopPropagation();
  $("#moreMenu")?.classList.toggle("hidden");
  $("#notifMenu")?.classList.add("hidden");
});
document.addEventListener("click", () => {
  $("#notifMenu")?.classList.add("hidden");
  $("#moreMenu")?.classList.add("hidden");
});

function openIdeaModal(i) {
  if (!$("#modalBody") || !$("#modal")) return;
  $("#modalBody").innerHTML = `
    <div style="font-size:2.4rem">${i.emoji}</div>
    <h3>${esc(i.title)}</h3>
    <div class="tags"><span class="tag">${esc(i.cat)}</span><span class="tag diff">${esc(i.diff)}</span></div>
    <p class="desc">${esc(i.desc)}</p>
    <div class="meta"><span>👥 ${esc(i.audience)}</span><span>₹ ${esc(i.model)}</span></div>
    <strong>Shuru kaise karein:</strong>
    <ul>${i.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>`;
  $("#modal").classList.remove("hidden");
}

function openAddIdeaModal() {
  if (!$("#modalBody") || !$("#modal")) return;
  $("#modalBody").innerHTML = `
    <h3>💡 Naya Startup Idea Add Karo</h3>
    <form id="newIdeaForm" style="margin-top:12px;">
      <div class="form-group">
        <label>Idea Title</label>
        <input id="niTitle" required placeholder="Jaise: Smart Parking App" />
      </div>
      <div class="form-grid">
        <div class="form-group">
          <label>Category</label>
          <select id="niCat">
            ${CATEGORIES.filter(c => c !== "All").map(c => `<option value="${c}">${c}</option>`).join("")}
          </select>
        </div>
        <div class="form-group">
          <label>Difficulty</label>
          <select id="niDiff">
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>
      </div>
      <div class="form-group">
        <label>Problem & Description</label>
        <textarea id="niDesc" rows="2" required placeholder="Yeh idea kis problem ko solve karega?"></textarea>
      </div>
      <div class="form-group">
        <label>Target Audience</label>
        <input id="niAud" placeholder="Jaise: College students, Car owners" />
      </div>
      <div class="form-group">
        <label>Revenue Model</label>
        <input id="niModel" placeholder="Jaise: Subscription / Commission" />
      </div>
      <button type="submit" class="btn btn-orange full-btn">Save Idea</button>
    </form>
  `;
  $("#modal").classList.remove("hidden");
}

$("#modalClose")?.addEventListener("click", () => $("#modal")?.classList.add("hidden"));
$("#modal")?.addEventListener("click", (e) => { if (e.target.id === "modal") $("#modal")?.classList.add("hidden"); });

/* ---------- DELEGATED EVENTS ---------- */
const viewEl = $("#view");

viewEl?.addEventListener("click", (e) => {
  const cat = e.target.closest("[data-cat]");
  if (cat) { state.category = cat.dataset.cat; ideas(); return; }

  const save = e.target.closest("[data-save]");
  if (save) {
    const id = +save.dataset.save;
    const was = state.saved.includes(id);
    state.saved = was ? state.saved.filter((x) => x !== id) : [...state.saved, id];
    store.set("saved", state.saved);
    if ($("#grid")) renderGrid();
    toast(was ? "Idea remove ho gaya" : "Idea save ho gaya ✓");
    return;
  }

  const det = e.target.closest("[data-details]");
  if (det) {
    const item = allIdeas().find((i) => i.id === +det.dataset.details);
    if (item) openIdeaModal(item);
    return;
  }

  if (e.target.id === "openAddIdea") {
    openAddIdeaModal();
    return;
  }

  const editGoal = e.target.closest("[data-edit-goal]");
  if (editGoal) {
    const type = editGoal.dataset.editGoal;
    const label = type === "cost" ? "Estimated Startup Cost (jaise ₹1.5L)" : "Monthly Revenue Goal (jaise ₹80K)";
    const val = prompt(label, state.goals[type]);
    if (val && val.trim()) {
      state.goals[type] = val.trim();
      store.set("goals", state.goals);
      dashboard();
      toast("Goal update ho gaya!");
    }
  }
});

viewEl?.addEventListener("input", (e) => {
  if (e.target.id === "q") { state.query = e.target.value; renderGrid(); }
});

viewEl?.addEventListener("change", (e) => {
  const el = e.target;
  if (el.dataset.elig) {
    state.elig[el.dataset.elig] = el.checked;
    store.set("elig", state.elig);
    if ($("#rPct")) $("#rPct").textContent = readiness() + "%";
    if ($("#rBar")) $("#rBar").style.width = readiness() + "%";
  }
  if (el.dataset.step !== undefined) {
    const i = +el.dataset.step;
    state.roadmap = el.checked ? [...state.roadmap, i] : state.roadmap.filter((x) => x !== i);
    store.set("roadmap", state.roadmap);
    roadmap();
  }
});

viewEl?.addEventListener("submit", (e) => {
  if (e.target.id === "profileForm") {
    e.preventDefault();
    state.user = {
      ...state.user,
      name: ($("#profName")?.value || "").trim(),
      role: ($("#profRole")?.value || "").trim(),
      startup: ($("#profStartup")?.value || "").trim(),
      city: ($("#profCity")?.value || "").trim(),
      skills: ($("#profSkills")?.value || "").trim(),
      bio: ($("#profBio")?.value || "").trim()
    };
    store.set("user", state.user);
    updateHeaderUI();
    profile();
    toast("Founder Profile save ho gaya! ✅");
  }

  if (e.target.id === "pitchForm") {
    e.preventDefault();
    state.pitch = {
      startupName: ($("#pName")?.value || "").trim(),
      tagline: ($("#pTag")?.value || "").trim(),
      problem: ($("#pProb")?.value || "").trim(),
      solution: ($("#pSol")?.value || "").trim(),
      notes: ($("#pNotes")?.value || "").trim()
    };
    store.set("pitch", state.pitch);
    toast("Pitch notes save ho gaye! 📝");
  }
});

document.addEventListener("submit", (e) => {
  if (e.target.id === "newIdeaForm") {
    e.preventDefault();
    const newIdea = {
      id: Date.now(),
      emoji: "✨",
      title: ($("#niTitle")?.value || "").trim(),
      cat: $("#niCat")?.value || "EdTech",
      diff: $("#niDiff")?.value || "Medium",
      desc: ($("#niDesc")?.value || "").trim(),
      audience: ($("#niAud")?.value || "").trim() || "General Users",
      model: ($("#niModel")?.value || "").trim() || "Freemium / Paid",
      steps: ["Market research aur validation karein", "Chhota MVP banayein", "Pehle 20 users se feedback lein"],
      custom: true
    };
    state.customIdeas.unshift(newIdea);
    state.saved.push(newIdea.id);
    store.set("customIdeas", state.customIdeas);
    store.set("saved", state.saved);
    $("#modal")?.classList.add("hidden");
    renderGrid();
    toast("Naya idea add aur save ho gaya! 🎉");
  }
});

// Start App safely
checkAuth();
