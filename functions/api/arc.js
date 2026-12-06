export async function onRequest(context) {
  const { request } = context;
  const userEmail = request.headers.get("Cf-Access-Authenticated-User-Email") || "executive@orienwis.com";
  const timestamp = new Date().toISOString();

  if (request.method === "GET") {
    return new Response(
      JSON.stringify({
        status: "ONLINE",
        node: "Fomalhaut 6.7 // Boulder-JHB",
        operator: userEmail,
        timestamp,
        logs: [
          `[${timestamp}] Zero Trust session verified for ${userEmail}`,
          `[${timestamp}] Layer 01-03 telemetry nominal`
        ]
      }),
      {
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "no-store"
        }
      }
    );
  }

  if (request.method === "POST") {
    let body = {};
    try {
      body = await request.json();
    } catch (_) {}

    const directive = (body.directive || body.command || "PING").trim();
    return new Response(
      JSON.stringify({
        status: "EXECUTED",
        directive,
        operator: userEmail,
        timestamp,
        output: `[SYS] Directive "${directive}" acknowledged by Fomalhaut 6.7 Core (${userEmail}).`
      }),
      {
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "no-store"
        }
      }
    );
  }

  return new Response("Method Not Allowed", { status: 405 });
}
