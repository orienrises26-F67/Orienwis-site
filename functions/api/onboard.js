export async function onRequestPost(context) {
  const { request, env } = context;

  const json = (body, status = 200) =>
    new Response(JSON.stringify(body), {
      status,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store"
      }
    });

  // 1. Enforce Origin check
  const origin = request.headers.get("Origin") || "";
  if (origin && !origin.includes("orienwis.com") && !origin.includes("localhost") && !origin.includes("127.0.0.1")) {
    return json({ ok: false, error: "Unauthorized request origin." }, 403);
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return json({ ok: false, error: "Malformed JSON payload." }, 400);
  }

  // 2. Extract and sanitize fields
  const clean = (val, max = 500) =>
    typeof val === "string" ? val.trim().slice(0, max) : "";

  const classification = clean(payload.classification, 80);
  const principalName  = clean(payload.principalName, 150);
  const principalTitle = clean(payload.principalTitle, 150);
  const officialEmail  = clean(payload.officialEmail, 200).toLowerCase();
  const entityName     = clean(payload.entityName, 200);
  const jurisdiction   = clean(payload.jurisdiction, 120);
  const programScope   = clean(payload.programScope, 120);
  const mandateBrief   = clean(payload.mandateBrief, 4000);
  const attested       = payload.attested === true;

  // 3. Server-side validation
  const allowedClasses = [
    "Private Enterprise",
    "Government / Public Sector",
    "Strategic Alliance"
  ];
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(officialEmail);

  if (
    !allowedClasses.includes(classification) ||
    !principalName ||
    !principalTitle ||
    !emailValid ||
    !entityName ||
    !jurisdiction ||
    !programScope ||
    !mandateBrief ||
    !attested
  ) {
    return json(
      { ok: false, error: "Server validation failed: incomplete or invalid dossier fields." },
      400
    );
  }

  // 4. Generate authoritative server-side Reference ID & timestamp
  const refCode =
    "ARC-" +
    crypto.randomUUID().replace(/-/g, "").slice(0, 8).toUpperCase();
  const submittedAt = new Date().toISOString();

  // 5. Verify environment secrets are configured
  if (!env.RESEND_API_KEY || !env.ONBOARDING_INBOX) {
    return json(
      { ok: false, error: "Server mail transport not yet configured." },
      503
    );
  }

  // 6. Dispatch formatted institutional dossier to private inbox
  const emailBody = [
    `ORIEN W.I.S & FOMALHAUT 6.7 — A.R.C. INSTITUTIONAL DOSSIER`,
    `Reference ID:   ${refCode}`,
    `Timestamp UTC:  ${submittedAt}`,
    `------------------------------------------------------------`,
    `Classification: ${classification}`,
    `Legal Entity:   ${entityName}`,
    `Jurisdiction:   ${jurisdiction}`,
    `Program Scope:  ${programScope}`,
    `------------------------------------------------------------`,
    `Principal Name: ${principalName}`,
    `Principal Role: ${principalTitle}`,
    `Official Email: ${officialEmail}`,
    `Attestation:    CONFIRMED`,
    `------------------------------------------------------------`,
    `MANDATE BRIEF:`,
    mandateBrief
  ].join("\n");

  const mailRes = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      from: env.ONBOARDING_FROM || "Orien W.I.S Gateway <onboarding@orienwis.com>",
      to: [env.ONBOARDING_INBOX],
      reply_to: officialEmail,
      subject: `[${refCode}] Institutional Dossier — ${entityName} (${classification})`,
      text: emailBody
    })
  });

  if (!mailRes.ok) {
    return json(
      { ok: false, error: "Upstream dossier dispatch failed. Please retry." },
      502
    );
  }

  return json({
    ok: true,
    refCode,
    entityName,
    jurisdiction,
    division: programScope
  });
}
