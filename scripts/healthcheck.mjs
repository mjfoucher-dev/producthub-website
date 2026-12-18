/* Hourly check that the site and its server functions are up. Runs from
   .github/workflows/healthcheck.yml; run by hand with: node scripts/healthcheck.mjs

   It never submits a real join request, so nothing is posted to Slack. Instead it asks
   each function's built-in check (?check / plain GET), which also proves the function loads.
   That's what broke on Nov 25, 2026: api/join.js crashed on load for three weeks unnoticed.

   Prints one line per check and exits 1 if any fail. With --report it also writes
   healthcheck-report.md for the workflow to post. */

const SITE = process.env.SITE || "https://producthub.info";

const checks = [
  ["Homepage loads", async () => {
    const r = await fetch(`${SITE}/`);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
  }],
  ["Slack join form (api/join)", async () => {
    const r = await fetch(`${SITE}/api/join?check`, { cache: "no-store" });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const j = await r.json();
    if (!j.SLACK_WEBHOOK_URL) throw new Error("SLACK_WEBHOOK_URL is not set in Vercel");
    // A blank submission must be rejected as invalid (400), not crash (500).
    const p = await fetch(`${SITE}/api/join`, { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" });
    if (p.status !== 400) throw new Error(`blank submission returned HTTP ${p.status}, expected 400`);
  }],
  ["Slack Approve/Decline buttons (api/slack-action)", async () => {
    const r = await fetch(`${SITE}/api/slack-action`, { cache: "no-store" });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const j = await r.json();
    const missing = ["SLACK_SIGNING_SECRET", "SLACK_INVITE_LINK", "RESEND_API_KEY"].filter(k => !j[k]);
    if (missing.length) throw new Error(`not set in Vercel: ${missing.join(", ")}`);
    if (!/^looks like/.test(j.signing_secret_shape)) throw new Error(`signing secret ${j.signing_secret_shape}`);
    if (j.resend_domain !== "verified") throw new Error(`Resend domain status: ${j.resend_domain}`);
  }],
  ["Website editor sign-in (api/auth)", async () => {
    const r = await fetch(`${SITE}/api/auth?check`, { cache: "no-store" });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const j = await r.json();
    const missing = ["GITHUB_OAUTH_CLIENT_ID", "GITHUB_OAUTH_CLIENT_SECRET"].filter(k => !j[k]);
    if (missing.length) throw new Error(`not set in Vercel: ${missing.join(", ")}`);
  }]
];

const failures = [];
for (const [name, run] of checks) {
  try { await run(); console.log(`ok    ${name}`); }
  catch (e) { failures.push(`- **${name}**: ${e.message}`); console.log(`FAIL  ${name}: ${e.message}`); }
}

if (process.argv.includes("--report")) {
  const { writeFileSync } = await import("node:fs");
  writeFileSync("healthcheck-report.md", failures.join("\n") + "\n");
}
process.exit(failures.length ? 1 : 0);
