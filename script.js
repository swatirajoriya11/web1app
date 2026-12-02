const startupIdeas = [
  {
    id: 1,
    emoji: "🤖",
    title: "AI Study Assistant",
    category: "EdTech",
    difficulty: "Medium",
    description: "Students ko personalised study plans aur doubt-solving nahi mil paate.",
    audience: "School & college students (Class 8–12, UG)",
    revenueModel: "Freemium + Premium Subscription",
    estimatedCost: "₹1.5L",
    roadmapHint: "Build a WhatsApp/Web MVP using OpenAI API and test with 50 local coaching students."
  },
  {
    id: 2,
    emoji: "👕",
    title: "Sustainable Fashion Brand",
    category: "Fashion",
    difficulty: "Medium",
    description: "Fast fashion se environment ko bahut nuksaan ho raha hai.",
    audience: "Eco-conscious youth (18–35 years)",
    revenueModel: "Direct-to-Consumer (D2C)",
    estimatedCost: "₹2.5L",
    roadmapHint: "Source organic cotton fabrics from Tiruppur/Jaipur and launch a 5-SKU Instagram store."
  },
  {
    id: 3,
    emoji: "📣",
    title: "Local Business Marketing Studio",
    category: "Marketing",
    difficulty: "Easy",
    description: "Chhote dukandaar ke paas social media aur ads ke liye time aur skill nahi hai.",
    audience: "Local shops, cafes, clinics",
    revenueModel: "Monthly retainer packages",
    estimatedCost: "₹30K",
    roadmapHint: "Offer a free 7-day Instagram Reels trial to 5 cafes in your city to build case studies."
  },
  {
    id: 4,
    emoji: "🤝",
    title: "Tier-2 Founder Community",
    category: "Community",
    difficulty: "Easy",
    description: "Chhote shehron ke founders ko mentorship aur co-founders nahi milte.",
    audience: "Early-stage founders in Tier-2/3 cities",
    revenueModel: "Paid membership & local pitch events",
    estimatedCost: "₹20K",
    roadmapHint: "Start a curated city group and host weekend coffee meetups."
  },
  {
    id: 5,
    emoji: "♻️",
    title: "Smart E-Waste Pickup App",
    category: "Cleantech",
    difficulty: "Hard",
    description: "Purane phones aur laptops ghar mein pade rehte hain, safe recycling nahi hoti.",
    audience: "Urban households & IT offices",
    revenueModel: "Refurbishing margin + B2B recycling tie-ups",
    estimatedCost: "₹3.0L",
    roadmapHint: "Partner with certified local e-waste recyclers and launch doorstep pickup scheduling."
  },
  {
    id: 6,
    emoji: "🥗",
    title: "Healthy Ghar-Ka-Khana Tiffin",
    category: "FoodTech",
    difficulty: "Easy",
    description: "Working professionals aur students ko roz healthy aur hygienic khana nahi milta.",
    audience: "PG students & corporate employees",
    revenueModel: "Weekly & Monthly meal subscriptions",
    estimatedCost: "₹80K",
    roadmapHint: "Start from a home kitchen with FSSAI registration and deliver to 2 nearby hostels."
  }
];

const roadmapSteps = [
  "Problem aur Target Audience validate karo (10 customer interviews)",
  "Ek simple Landing Page ya MVP (Minimum Viable Product) banao",
  "Pehle 10 paying customers acquire karo",
  "Basic financials, pricing aur monthly revenue goal set karo",
  "Pitch deck taiyaar karo aur angel investors / incubators ko apply karo"
];

let selectedCategory = "All";
let savedIds = JSON.parse(localStorage.getItem("sb_saved_ideas")) || [];
let completedSteps = JSON.parse(localStorage.getItem("sb_roadmap_steps")) || [];

// Initialize App State on Load
window.addEventListener("DOMContentLoaded", () => {
  const user = JSON.parse(localStorage.getItem("sb_user"));
  if (user) {
    showApp(user);
  }
  handleHashRoute();
});

window.addEventListener("hashchange", handleHashRoute);

function switchAuthTab(tab) {
  document.getElementById("tab-login").classList.toggle("active", tab === "login");
  document.getElementById("tab-signup").classList.toggle("active", tab === "signup");
  document.getElementById("auth-submit-btn").textContent = tab === "login" ? "Login Karo" : "Account Banao";
}

function togglePassword() {
  const pwd = document.getElementById("password");
  pwd.type = pwd.type === "password" ? "text" : "password";
}

function fillDemoAccount(e) {
  e.preventDefault();
  document.getElementById("email").value = "founder@startupbana.in";
  document.getElementById("password").value = "123456";
}

function handleAuth(e) {
  e.preventDefault();
  const email = document.getElementById("email").value;
  const name = email.split("@")[0];
  const formattedName = name.charAt(0).toUpperCase() + name.slice(1);
  const user = { name: formattedName, email };
  localStorage.setItem("sb_user", JSON.stringify(user));
  showApp(user);
  navigateTo("dashboard");
}

function loginAsGuest() {
  const user = { name: "Founder", email: "guest@startupbana.in" };
  localStorage.setItem("sb_user", JSON.stringify(user));
  showApp(user);
  navigateTo("dashboard");
}

function logout() {
  localStorage.removeItem("sb_user");
  location.hash = "";
  location.reload();
}

function showApp(user) {
  document.getElementById("auth-screen").classList.add("hidden");
  document.getElementById("app-shell").classList.remove("hidden");
  document.getElementById("user-name").textContent = user.name;
  document.getElementById("hero-user-name").textContent = user.name;
  document.getElementById("user-avatar").textContent = user.name.charAt(0).toUpperCase();
  updateDashboardStats();
  renderIdeas();
  renderRoadmap();
}

function toggleSidebar() {
  document.getElementById("sidebar").classList.toggle("hidden");
}

function navigateTo(view) {
  location.hash = `#/${view}`;
}

function handleHashRoute() {
  const user = localStorage.getItem("sb_user");
  if (!user) return;

  const hash = location.hash.replace("#/", "") || "dashboard";
  ["dashboard", "ideas", "roadmap"].forEach((v) => {
    const el = document.getElementById(`view-${v}`);
    if (el) el.classList.toggle("hidden", v !== hash);
  });
}

function setCategory(cat, btn) {
  selectedCategory = cat;
  document.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
  btn.classList.add("active");
  renderIdeas();
}

function renderIdeas() {
  const query = document.getElementById("search-input").value.toLowerCase();
  const grid = document.getElementById("ideas-grid");

  const filtered = startupIdeas.filter((idea) => {
    const matchesCat = selectedCategory === "All" || idea.category === selectedCategory;
    const matchesSearch =
      idea.title.toLowerCase().includes(query) ||
      idea.description.toLowerCase().includes(query) ||
      idea.category.toLowerCase().includes(query);
    return matchesCat && matchesSearch;
  });

  grid.innerHTML = filtered
    .map((idea) => {
      const isSaved = savedIds.includes(idea.id);
      return `
        <div class="idea-card">
          <div>
            <div class="idea-top">
              <span class="idea-emoji">${idea.emoji}</span>
              <span>🏷️</span>
            </div>
            <h3>${idea.title}</h3>
            <div class="badges">
              <span class="badge-cat">${idea.category}</span>
              <span class="badge-diff">${idea.difficulty}</span>
            </div>
            <p class="idea-desc">${idea.description}</p>
            <div class="idea-meta">
              <span>👥 ${idea.audience}</span>
              <span>₹ ${idea.revenueModel}</span>
            </div>
          </div>
          <div class="idea-actions">
            <button class="btn-outline" onclick="openIdeaModal(${idea.id})">Details Dekho</button>
            <button class="btn-save ${isSaved ? "saved" : ""}" onclick="toggleSaveIdea(${idea.id})">
              ${isSaved ? "Saved ✓" : "Save Idea"}
            </button>
          </div>
        </div>
      `;
    })
    .join("");
}

function toggleSaveIdea(id) {
  if (savedIds.includes(id)) {
    savedIds = savedIds.filter((item) => item !== id);
  } else {
    savedIds.push(id);
  }
  localStorage.setItem("sb_saved_ideas", JSON.stringify(savedIds));
  renderIdeas();
  updateDashboardStats();
}

function openIdeaModal(id) {
  const idea = startupIdeas.find((i) => i.id === id);
  if (!idea) return;

  document.getElementById("modal-body").innerHTML = `
    <div style="font-size: 36px; margin-bottom: 10px;">${idea.emoji}</div>
    <h2 style="margin-bottom: 8px;">${idea.title}</h2>
    <p style="color: #64748b; font-size: 14px; margin-bottom: 16px;">${idea.description}</p>
    <p style="font-size: 13px; margin-bottom: 8px;"><strong>Target Audience:</strong> ${idea.audience}</p>
    <p style="font-size: 13px; margin-bottom: 8px;"><strong>Revenue Model:</strong> ${idea.revenueModel}</p>
    <p style="font-size: 13px; margin-bottom: 14px;"><strong>Estimated Cost:</strong> ${idea.estimatedCost}</p>
    <div style="background: #f1f5f9; padding: 12px; border-radius: 10px; font-size: 13px;">
      <strong>🚀 First Step:</strong> ${idea.roadmapHint}
    </div>
  `;
  document.getElementById("idea-modal").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("idea-modal").classList.add("hidden");
}

function renderRoadmap() {
  const list = document.getElementById("roadmap-list");
  list.innerHTML = roadmapSteps
    .map((step, idx) => {
      const checked = completedSteps.includes(idx);
      return `
        <label class="roadmap-item">
          <input type="checkbox" ${checked ? "checked" : ""} onchange="toggleStep(${idx})" />
          <span style="${checked ? "text-decoration: line-through; color: #94a3b8;" : ""}">
            <strong>Step ${idx + 1}:</strong> ${step}
          </span>
        </label>
      `;
    })
    .join("");
}

function toggleStep(idx) {
  if (completedSteps.includes(idx)) {
    completedSteps = completedSteps.filter((i) => i !== idx);
  } else {
    completedSteps.push(idx);
  }
  localStorage.setItem("sb_roadmap_steps", JSON.stringify(completedSteps));
  renderRoadmap();
  updateDashboardStats();
}

function updateDashboardStats() {
  document.getElementById("stat-saved").textContent = savedIds.length;
  const readiness = Math.round((completedSteps.length / roadmapSteps.length) * 100);
  document.getElementById("stat-readiness").textContent = `${readiness}%`;
}
