// Guards the one thing nothing else in this repo watches: that cuspflow.co is
// the only hostname this site is served from. Run after a deploy:
//
//   npm run check:host
//
// ── WHY THIS EXISTS ─────────────────────────────────────────────────────────
// Cloudflare mints a `workers.dev` host for every Worker and leaves it enabled
// by default, so this site was simultaneously live at
// cuspflow-web.mike-f52.workers.dev, serving the full build with
// `robots.txt: Allow: /` and a sitemap pointing at cuspflow.co.
//
// Nothing a person would think to inspect was wrong: every page carried a
// canonical naming cuspflow.co, the sitemap listed only cuspflow.co URLs, and
// robots.txt named the right site. That exact configuration failed on
// splitre.app — Google indexed splitre-web.pages.dev as a separate site, with
// all 66 sitemap URLs duplicated, and ranked it above the real domain on a
// search for the brand. A canonical is a hint, not an instruction. So a
// duplicate has to be closed at the request, and then watched.
//
// This runs against the live site, so it belongs AFTER the deploy step in
// .github/workflows/deploy.yml, not before: it verifies what actually went out,
// which is the only thing that matters here. A correct wrangler.toml that was
// never deployed looks identical to a fixed site.

const CANONICAL = "https://cuspflow.co";

// Must 301 to the canonical host. Serving the same bytes on two hostnames is a
// duplicate site; a redirect is the only answer that cannot be overruled.
const MUST_REDIRECT = ["https://www.cuspflow.co"];

// Must not serve this site at all. `workers_dev = false` in wrangler.toml is
// what closes these, so any answer carrying HTML means the setting was removed,
// or a deploy went out from a config that never had it.
const MUST_NOT_SERVE = ["https://cuspflow-web.mike-f52.workers.dev"];

const errors = [];

async function get(url) {
  const res = await fetch(url, { redirect: "manual" });
  const type = res.headers.get("content-type") ?? "";
  return {
    status: res.status,
    location: res.headers.get("location"),
    robots: res.headers.get("x-robots-tag"),
    html: type.includes("text/html"),
  };
}

for (const origin of MUST_REDIRECT) {
  try {
    const { status, location } = await get(`${origin}/`);
    if (status !== 301) {
      errors.push(`${origin} answered ${status}, expected 301. A duplicate of the site is indexable again.`);
    } else if (!location?.startsWith(CANONICAL)) {
      errors.push(`${origin} redirects to ${location}, expected ${CANONICAL}.`);
    }
  } catch (err) {
    // www having no DNS record at all was the original bug worker/www-redirect.ts
    // was written to fix, so an unreachable www is a failure, not a pass.
    errors.push(`${origin} could not be reached: ${err.message}`);
  }
}

for (const origin of MUST_NOT_SERVE) {
  try {
    const { status, html } = await get(`${origin}/`);
    if (status === 200 && html) {
      errors.push(
        `${origin} is serving the site (200 text/html). ` +
          `Set workers_dev = false in wrangler.toml and redeploy.`,
      );
    }
  } catch {
    // A DNS or TLS failure is the expected state once workers.dev is off.
  }
}

// The inverse check, and the more important one. A guard that only looks for
// duplicates is happy to pass on a deindexed production site: an over-broad
// noindex, or a redirect rule that starts matching the apex, would be far worse
// than the duplicate this script exists to prevent. Fail loudly on either.
try {
  const { status, robots } = await get(`${CANONICAL}/`);
  if (status !== 200) errors.push(`${CANONICAL} answered ${status}, expected 200.`);
  if (robots && /noindex/i.test(robots)) {
    errors.push(`${CANONICAL} is serving "X-Robots-Tag: ${robots}". Production is being deindexed.`);
  }
} catch (err) {
  errors.push(`${CANONICAL} could not be reached: ${err.message}`);
}

if (errors.length) {
  console.error(`check:host found ${errors.length} problem${errors.length > 1 ? "s" : ""}:\n`);
  for (const e of errors) console.error(`  ${e}`);
  console.error("\nSee the workers_dev comment in wrangler.toml. Any hostname that serves");
  console.error("this build is a separate site to a crawler unless it redirects or is closed.");
  process.exit(1);
}

console.log(
  `check:host ok (${CANONICAL} is 200 and indexable; ` +
    `${MUST_REDIRECT.length} hostname redirects to it, ${MUST_NOT_SERVE.length} serves nothing)`,
);
