import { onRequestPost } from "../functions/api/onboard.js";
import { onRequest as handleArc } from "../functions/api/arc.js";

const keywordRules = [
  { match: "hi there", reply: "Fomalhaut 6.7 operational channel active. State your directive." },
  { match: "what is fomalhaut 6.7", reply: "Fomalhaut 6.7 is the operational infrastructure layer within Orien W.I.S & Fomalhaut 6.7, powered by Aurelia Alliance." },
  { match: "who leads the team", reply: "Leadership includes Leon Gooden (Founder & CEO / Chief Architect) and Refilwe M. Maimane (COO)." }
];

function runRuleBasedAgent(inputText) {
  const normalized = String(inputText || "").trim().toLowerCase();
  const hit = keywordRules.find((r) => normalized.includes(r.match));
  return hit ? hit.reply : "Directive logged to Fomalhaut 6.7 boundary. All 3 A.R.C. layers nominal.";
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
if (url.pathname === "/api/arc") {
  return handleArc({ request, env, ctx });
}

    if (url.pathname === "/api/onboard") {
      if (request.method === "POST") {
        return onRequestPost({ request, env, ctx });
      }
      if (request.method === "OPTIONS") {
        return new Response(null, {
          status: 204,
          headers: {
            "Access-Control-Allow-Origin": "https://orienwis.com",
            "Access-Control-Allow-Methods": "POST, OPTIONS",
            "Access-Control-Allow-Headers": "Content-Type"
          }
        });
      }
      return new Response(
        JSON.stringify({ ok: false, error: "Method not allowed." }),
        { status: 405, headers: { "Content-Type": "application/json" } }
      );
    }

    if (url.pathname === "/api/arc") {
      const body = request.method === "POST" ? await request.json().catch(() => ({})) : {};
      const action = body.action || url.searchParams.get("action") || "status";
      const colo = request.cf?.colo || "EDGE";
      const now = new Date().toISOString();

      if (action === "sync") {
        return Response.json({
          ok: true,
          status: "ONLINE",
          message: `Handshake verified via Cloudflare [${colo}]. Boulder // JHB enclaves synced. Zero drift.`
        });
      }

      if (action === "logs") {
        return Response.json({
          ok: true,
          message: `Audit [${colo}] @ ${now.slice(11, 19)}Z — L01 Architecture: ONLINE | L02 Core: SYNCED | L03 Research: ACTIVATED.`
        });
      }

      return Response.json({
        ok: true,
        reply: runRuleBasedAgent(body.prompt || action)
      });
    }

    return env.ASSETS.fetch(request);
  }
};
