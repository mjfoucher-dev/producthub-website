// Vercel function: receives Slack join requests from the website and posts
// them to the private #join-requests channel with Approve / Decline buttons.
// Button clicks are handled by api/slack-action.mjs.
// Env: SLACK_WEBHOOK_URL (incoming webhook for #join-requests).
//      RESEND_API_KEY    (optional: if Slack can't be reached, the request is emailed to ALERT_TO instead)
// Health check: GET /api/join?check shows whether the webhook is set (used by .github/workflows/healthcheck.yml).

const clip = (v, n) => String(v || "").trim().slice(0, n);
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const json = (body, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
const ALERT_TO = "michael@producthub.info";

// Last resort so a join request is never lost: email it to the hosts.
async function emailFallback(reason, fields) {
  const key = (process.env.RESEND_API_KEY || "").trim();
  if (!key) return false;
  const text = [
    `A Slack join request from the website could not be posted to #join-requests (${reason}).`,
    "Please invite this person by hand, then fix the Slack webhook (SLACK_WEBHOOK_URL in Vercel).", "",
    ...Object.entries(fields).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`)
  ].join("\n");
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: "ProductHub website <hello@producthub.info>", to: [ALERT_TO], reply_to: fields.Email,
        subject: `Slack join request from ${fields.Name} (Slack post failed)`, text })
    });
    if (!r.ok) console.error("join: fallback email failed", r.status, (await r.text()).slice(0, 200));
    return r.ok;
  } catch (e) { console.error("join: fallback email failed", e); return false; }
}

export async function GET(request) {
  if (!new URL(request.url).searchParams.has("check")) return json({ error: "Method not allowed" }, 405);
  return json({ SLACK_WEBHOOK_URL: Boolean(process.env.SLACK_WEBHOOK_URL), RESEND_API_KEY: Boolean(process.env.RESEND_API_KEY) });
}

export async function POST(request) {
  let b;
  try { b = await request.json(); } catch { return json({ error: "Invalid request." }, 400); }
  if (!b || typeof b !== "object") return json({ error: "Invalid request." }, 400);
  if (b.company) return json({ ok: true }); // honeypot: quietly drop bots

  const name = clip(b.name, 120), email = clip(b.email, 200), work = clip(b.work, 1000);
  const linkedin = clip(b.linkedin, 300), heard = clip(b.heard, 300);
  if (!name || !work || !/^[^\s@<>|]+@[^\s@<>|]+\.[^\s@<>|]+$/.test(email)) {
    return json({ error: "Name, a valid email and what you work on are required." }, 400);
  }
  if (linkedin && !/^https?:\/\//i.test(linkedin)) return json({ error: "LinkedIn must be a link." }, 400);

  const fields = { Name: name, Email: email, "Works on": work, LinkedIn: linkedin, "Heard via": heard };
  const hook = (process.env.SLACK_WEBHOOK_URL || "").trim();
  if (!hook) {
    console.error("join: SLACK_WEBHOOK_URL is not set");
    if (await emailFallback("SLACK_WEBHOOK_URL is not set", fields)) return json({ ok: true });
    return json({ error: "Slack webhook is not configured." }, 500);
  }

  const details = [
    `*New Slack join request*`,
    `*Name:* ${esc(name)}`,
    `*Email:* ${esc(email)}`,
    `*Works on:* ${esc(work)}`,
    linkedin && `*LinkedIn:* ${esc(linkedin)}`,
    heard && `*Heard via:* ${esc(heard)}`
  ].filter(Boolean).join("\n");

  const value = JSON.stringify({ name, email }).slice(0, 2000);
  const message = {
    text: `New Slack join request from ${name}`,
    blocks: [
      { type: "section", text: { type: "mrkdwn", text: details } },
      { type: "actions", block_id: "decision", elements: [
        { type: "button", action_id: "approve", style: "primary", text: { type: "plain_text", text: "Approve & send invite" }, value,
          confirm: { title: { type: "plain_text", text: "Send invite?" }, text: { type: "plain_text", text: `Email the Slack invite link to ${email}.`.slice(0, 300) },
                     confirm: { type: "plain_text", text: "Send" }, deny: { type: "plain_text", text: "Cancel" } } },
        { type: "button", action_id: "decline", style: "danger", text: { type: "plain_text", text: "Decline" }, value }
      ] }
    ]
  };

  try {
    const r = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(message) });
    if (!r.ok) throw new Error(`Slack responded ${r.status}`);
  } catch (e) {
    console.error("join: Slack webhook failed", e);
    if (await emailFallback(e.message, fields)) return json({ ok: true });
    return json({ error: "Could not reach Slack." }, 502);
  }
  return json({ ok: true });
}
