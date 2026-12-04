import { onRequestPost } from "../functions/api/onboard.js";

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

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

    return env.ASSETS.fetch(request);
  }
};
