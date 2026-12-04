import { PLATFORM_ROUTES } from "./routes/routes.js";

const ARCHITECTURE_LAYERS = [
  { layer: "Layer 01", name: "Cloud9OS", role: "World-Facing Sovereign Layer" },
  { layer: "Layer 02", name: "AliothXgen7.0", role: "Cognitive Engine" },
  { layer: "Layer 03", name: "Orien W.I.S", role: "Intelligence System" },
  { layer: "Layer 04", name: "Fomalhaut 6.7", role: "Operational Infrastructure" },
  { layer: "Layer 05", name: "OLI OS", role: "Governance & Oversight Layer" },
  { layer: "Layer 06", name: "Hardware / Network / Environment", role: "Physical Foundation" }
];

const PORTAL_TIERS = [
  {
    id: "tier-1",
    tier: "Tier 1 — Executive",
    access: "Founder & CEO (Leon Gooden), COO (Refilwe M. Maimane), Executive Operations",
    scope: [
      "Full cross-hemisphere strategic directives and architecture approvals",
      "Executive briefing logs and operational readiness oversight",
      "Controlled authorization over Fomalhaut 6.7 integration milestones"
    ]
  },
  {
    id: "tier-2",
    tier: "Tier 2 — Regional & Project Leads",
    access: "Johannesburg & U.S. operational leads, scoped project workspaces",
    scope: [
      "Regional coordination across South Africa and U.S. workstreams",
      "Project lifecycle documentation (blueprints, risk matrices, status updates)",
      "Scoped access to assigned operational modules without Tier 1 overrides"
    ]
  },
  {
    id: "tier-3",
    tier: "Tier 3 — Approved Partners / Briefings",
    access: "NDA-cleared collaborators and approved informational views",
    scope: [
      "Read-only access to approved partner or briefing materials",
      "No direct execution rights into Fomalhaut 6.7 operational infrastructure",
      "Activity scoped strictly to authorized partnership deliverables"
    ]
  }
];

const BRIDGE_CONTROLS = [
  {
    title: "1. Workspace Separation",
    detail: "Keep Fomalhaut 6.7 agent logic, keyword rules, test scripts, and OpenClaw configs isolated from browser site assets."
  },
  {
    title: "2. Backend API Gateway",
    detail: "Route portal requests through a protected server endpoint that validates session/role state before invoking agent logic."
  },
  {
    title: "3. Server-Side Secrets",
    detail: "Store API keys and model credentials strictly in backend environment variables—never in client JS or committed files."
  }
];

const GOVERNANCE_ITEMS = [
  {
    title: "Communication & Tone",
    detail: "Calm, authoritative, visionary, and precise—avoiding speculation, unverified claims, or emotional framing."
  },
  {
    title: "Security & Access Discipline",
    detail: "Encryption, role-based access control, mandatory NDA gates for external vetting, and auditable automation."
  },
  {
    title: "Documentation Standard",
    detail: "Maintain clear system blueprints, risk matrices, and review notes across active platform and infrastructure tracks."
  }
];

let activeRouteId = "gateway";
let activeTierId = "tier-1";

function renderView(route) {
  if (route.id === "architecture") {
    return `
      <div class="grid">
        ${ARCHITECTURE_LAYERS.map(
          (item) => `
          <article class="card">
            <span class="badge">${item.layer}</span>
            <h3>${item.name}</h3>
            <p>${item.role}</p>
          </article>
        `
        ).join("")}
      </div>
    `;
  }

  if (route.id === "portal") {
    const selectedTier = PORTAL_TIERS.find((t) => t.id === activeTierId) || PORTAL_TIERS[0];
    return `
      <div class="tier-bar" role="tablist" aria-label="Portal Access Tiers">
        ${PORTAL_TIERS.map(
          (t) => `
          <button type="button" data-tier="${t.id}" class="tier-btn ${t.id === selectedTier.id ? "active" : ""}">
            ${t.tier}
          </button>
        `
        ).join("")}
      </div>
      <div class="preview-box">
        <span class="badge">Selected Role Preview</span>
        <h3>${selectedTier.tier}</h3>
        <p>${selectedTier.access}</p>
        <ul>
          ${selectedTier.scope.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>
    `;
  }

  if (route.id === "fomalhaut-bridge") {
    return `
      <div class="grid">
        ${BRIDGE_CONTROLS.map(
          (item) => `
          <article class="card">
            <span class="badge">Bridge Control</span>
            <h3>${item.title}</h3>
            <p>${item.detail}</p>
          </article>
        `
        ).join("")}
      </div>
    `;
  }

  if (route.id === "governance") {
    return `
      <div class="grid">
        ${GOVERNANCE_ITEMS.map(
          (item) => `
          <article class="card">
            <span class="badge">Standard</span>
            <h3>${item.title}</h3>
            <p>${item.detail}</p>
          </article>
        `
        ).join("")}
      </div>
    `;
  }

  return `
    <div class="grid">
      <article class="card">
        <span class="badge">Dual-Hemisphere Anchor</span>
        <h3>U.S. & South Africa</h3>
        <p>Coordinated structure bridging U.S. planning and Johannesburg operational execution under Orien W.I.S & Fomalhaut 6.7.</p>
      </article>
      <article class="card">
        <span class="badge">Precision & Minimalism</span>
        <h3>New World Aesthetic</h3>
        <p>Calm, authoritative, structured interface design aligned with Aurelia Alliance standards.</p>
      </article>
      <article class="card">
        <span class="badge">Parallel Track</span>
        <h3>Fomalhaut 6.7 Agent</h3>
        <p>Keep agent code and keyword/LLM testing in its dedicated Fomalhaut 6.7 workspace while building out Orien W.I.S.</p>
      </article>
    </div>
  `;
}

function renderApp() {
  const current = PLATFORM_ROUTES.find((r) => r.id === activeRouteId) || PLATFORM_ROUTES[0];
  const app = document.getElementById("app");
  app.innerHTML = `
    <header class="topbar">
      <div class="brand">ORIEN W.I.S</div>
      <nav class="nav-links" aria-label="Primary Platform Navigation">
        ${PLATFORM_ROUTES.map(
          (r) => `
          <button type="button" data-route="${r.id}" class="${r.id === current.id ? "active" : ""}">
            ${r.label}
          </button>
        `
        ).join("")}
          <a href="onboarding.html">Onboarding</a>
      </nav>
    </header>
    <main class="container">
      <span class="badge">Orien W.I.S Platform</span>
      <h1>${current.title}</h1>
      <p class="lead">${current.summary}</p>
      ${renderView(current)}
    </main>
  `;

  app.querySelectorAll("nav button").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeRouteId = btn.getAttribute("data-route");
      renderApp();
    });
  });

  app.querySelectorAll("[data-tier]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeTierId = btn.getAttribute("data-tier");
      renderApp();
    });
  });
}

renderApp();
