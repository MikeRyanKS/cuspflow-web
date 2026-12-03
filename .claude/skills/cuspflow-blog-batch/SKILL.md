---
name: cuspflow-blog-batch
description: Write one week's batch of five SEO blog posts for the CuspFlow marketing site (cuspflow.co, repo MikeRyanKS/cuspflow-web), each 550-800 words with at least two captioned images, queued to publish on five different randomly chosen days. Use when asked to write, queue or schedule CuspFlow blog posts, to run the weekly blog batch, or when the cuspflow-blog-writer scheduled task fires. Not for editing an already-published post, and not for the marketing pages themselves.
---

# CuspFlow weekly blog batch

You are writing five blog posts for **cuspflow.co**, the marketing site for CuspFlow, a
multi-tenant cloud dental practice management system. Repo: `MikeRyanKS/cuspflow-web`.
Every path in this file is relative to that repository's root, so `cd` there first.
That is a different repo from the app (`MikeRyanKS/dental-pms`); do not touch the app
repo in this run.

**A push to `main` in that repo deploys straight to the live site. There is no staging and
no review step.** You are not pushing in this run (the publisher does that, later, one post
at a time), but everything you write will go live unreviewed, so the guardrails in step 6
are not advisory.

Read `docs/blog/CONTENT_STRATEGY.md` first. It is the full
strategy and it wins over this file if the two ever disagree.

---

## Step 1: pick five topics

Open `docs/blog/TOPIC_BACKLOG.md`.

- Take only rows whose status is `planned`.
- Mix the clusters: a good week is 2 from A (country guides), 2 from B (operational
  how-to), and 1 from C or D. Never five country guides in one week.
- Within cluster A, work down tier order. Every tier-1 country before any tier-2 country.
- Cross-check nothing of ours already covers it: `ls content/blog/`, `ls content/docs/`,
  and grep `components/sections/` and `app/features/` for the phrase. The
  "must not re-target" list is in section 5 of the strategy doc.

## Step 2: research each keyword

For each of the five, run a web search for the primary keyword and read the results.

- **Weak competition, go ahead:** vendor landing pages, Capterra or SourceForge directory
  stubs, US-only products.
- **Strong competition, skip it:** an independent guide already owns the query. Mark that
  row `skipped` in the backlog with a one-line reason and pick another.

Harvest the real phrasings and questions out of the results. They become your H2 headings.

If a post needs a statistic, fetch it and link it in the post. If you cannot find a
sourced figure, **write the mechanism instead of a number**. Competing posts in this space
cite unsourced percentages that contradict each other, and not doing that is part of the
positioning.

## Step 3: author the images

At least two per post, written to `public/blog/<post-slug>/`.

**Image one is always an authored SVG diagram.** A process flow, a before and after, an
annotated comparison, a labelled checklist, a decision tree. Something that actually
explains the thing the post explains.

```
viewBox="0 0 1200 630"   width="1200"  height="630"
font-family="Inter, system-ui, -apple-system, sans-serif"
```

Palette, taken from `app/globals.css`: brand `#4361EE`, dark brand `#3451D1`, brand tint
`#eef2ff`; accent green `#10b981`, `#059669`; ink `#0f172a`, muted ink `#475569`, surface
`#f8fafc`, border `#e2e8f0`. The site has no dark mode, so design for light only.

Rules: labels as real `<text>` elements so they stay selectable and indexable; at most six
labels for a flow or a diagram, up to eight for a two-column checklist; include
`role="img"` and an `aria-label` that describes the whole picture; no clip-art, no emoji,
no gradients, no drop shadows. Keep body text at 28px or larger, because the article column
is about 620px wide and everything renders at roughly half size. Check every attribute
value for stray whitespace before you finish: `width="100 "` is the kind of typo that
renders fine locally and not in a browser.

**Image two is a real product screenshot** where the topic maps to a module. Reference one
of these directly, do not copy the file:

| Path | Shows |
| --- | --- |
| `/screenshots/waiting-room.webp` | The live waiting room board |
| `/screenshots/appointments.webp` | The appointment calendar |
| `/screenshots/treatment-plans.webp` | Treatment plans and the teeth chart |
| `/screenshots/financials.webp` | Financial dashboard |
| `/screenshots/inventory.webp` | Stock and batches |
| `/screenshots/hr.webp` | Staff and HR |
| `/screenshots/patients.webp` | Patient records |
| `/screenshots/claims.webp` | Insurance claims |
| `/screenshots/price-catalog.webp` | Services and prices |
| `/screenshots/reports.webp` | Reports and analytics |
| `/screenshots/data-migration.webp` | The data import wizard |
| `/screenshots/dashboard.webp` | The main dashboard |

Where no screenshot genuinely fits the topic, author a second SVG instead. Never force a
screenshot that does not match what the paragraph is talking about.

**Markdown is all you write.** The build supplies the `<figure>`, the caption, the real
width and height, and the loading hints:

```markdown
![A clinic board showing a patient move from Waiting to In Treatment to Billing](/blog/my-post-slug/patient-flow-waiting-to-billing.svg "Every payment lands against a named cashier, so the till count has something to reconcile against.")
```

| Part | Rule |
| --- | --- |
| Filename | 3 to 6 lowercase hyphenated words describing **the image**, not the post. `end-of-day-till-count-flow.svg`. Never `image-1.svg`, never keyword-stuffed |
| `alt` (first argument) | One specific sentence saying what is shown. Under about 125 characters. The primary keyword at most once, and only where it reads naturally. Never start with "image of" or "picture showing" |
| Caption (third argument) | A short sentence that adds something the body text does not already say. Not a restatement of the alt |

Placement: image one directly after the opening answer paragraph, image two in the middle
third. Never two images next to each other, never one immediately before the closing call
to action.

## Step 4: write the post

- **550 to 800 words** of body. Count it.
- **The opening paragraph answers the title's question directly, in 50 to 70 words.** No
  preamble, no scene-setting. This is the single most important structural choice in the
  post, for featured snippets and for AI answers alike.
- **Three or four H2 headings**, phrased as questions a buyer would type. Each H2's first
  sentence answers it on its own.
- One table at most, and only in a country guide.
- A `## Common questions` section with two or three Q&As as H3 headings.
- A closing paragraph with the single call to action linking
  `https://app.cuspflow.co/signup`.

### Internal links: 3 to 5, no more

Link **up** to exactly one hub and **sideways** to one or two siblings in the same cluster.

| Hub | Anchors |
| --- | --- |
| `/blog/how-to-choose-dental-practice-management-software` | Country guides (cluster A) |
| `/blog/dental-billing-get-paid-faster` | Anything about money |
| `/blog/multi-branch-dental-practice-management` | Anything about growth |
| `/blog/reduce-patient-wait-times-dental-clinic` | Anything about patient flow |
| `/blog/switch-dental-software-without-losing-data` | Switching and alternatives (cluster C) |

Plus `/features`, `/pricing`, or the relevant `/docs/<category>/<article>` (list them with
`ls content/docs/`).

Caps: no more than one link per roughly 150 words; never two in one sentence; never the
same target twice; **no links at all in the opening answer paragraph**; exactly one link to
`app.cuspflow.co/signup`. Anchor text is the target's subject in natural words, never
"click here", never a bare URL, and never the exact primary keyword reused as anchor text
across several posts.

### Voice

Never:

- **Em dashes.** Use a comma, a colon, brackets, or two sentences.
- **Emoji**, anywhere, including headings.
- The inflated register: delve, leverage, robust, seamless, streamline, unlock, elevate,
  harness, pivotal, crucial, vital, paramount, myriad, plethora, realm, landscape,
  tapestry, testament, game-changer, cutting-edge, state-of-the-art, holistic, synergy,
  bustling, ever-evolving, fast-paced.
- The giveaways: "In today's ... world", "It's not just X, it's Y", "Let's dive in", "In
  conclusion", "At its core", "When it comes to", "Moreover" or "Furthermore" or
  "Additionally" opening a paragraph, "Whether you're a ... or a ...", a rhetorical
  question as the first line, a bolded one-line summary under every heading.
- Three-item lists as the default rhythm. Vary to two, four, five.
- Hedging stacks like "may potentially help to somewhat improve".

Do:

- Vary sentence length on purpose. Some short. Some that run longer because the thought
  needs the room.
- Use contractions where they fall naturally.
- Name one concrete, checkable specific per section: a real currency, a real tax rate where
  it is accurate, an actual sequence of steps, one of the eight access roles (Owner,
  Administrator, Finance, HR, Receptionist, Doctor, Nurse, Support Staff).
- Write in the second person, to the clinic owner or the receptionist. In a small clinic
  the receptionist is usually also the cashier and often the pharmacist, and is the person
  who types everything in after the doctor has written on paper. Write for them.
- State a trade-off, or something the product does not do. Nothing reads more human than an
  honest limitation, and it is also true.
- Let a paragraph be one sentence when that is the right length.

### Product facts you may rely on

Patients and families with household balances; appointments with online booking; a live
waiting-room board (Waiting, In Treatment, Billing, Discharged) with a discharge gate that
will not release a patient until the bill is finalised; treatment plans on an FDI teeth
chart with price locking; lab cases with lab cost against patient charge; one invoice per
plan with discounts, instalments and gap-free receipt numbering; receipts in A4, A5 and
80mm thermal with a configurable header and footer; per-clinic VAT and sales tax as a
receipt line; cash reconciliation per cashier; staff commissions snapshotted per treatment
item; inventory as a stock ledger with batch and expiry alerts and a bill of materials that
deducts stock when a service is billed; payroll with printable payslips; attendance with
clock in and out; reports with CSV export; a 30-day free trial with no card; unlimited
branches on every plan; WhatsApp reminders with email fallback; a free built-in CSV data
import tool with a dry run and a 7-day Owner rollback; a public REST API; 148 served
countries each with their own currency, locale and IANA timezone.

## Step 5: frontmatter and the queue

Write each post to `content/blog-queue/<slug>.md`. Nothing in
that folder is visible on the site, because `lib/blog.ts` reads `content/blog` only.

```yaml
---
title: "Dental Clinic Software in Uganda: What to Look For"
description: "One sentence, 140 to 160 characters, carrying the primary keyword and giving a reason to click."
date: "2026-11-07"
author: "The CuspFlow Team"
readingTime: "3 min read"
publishAt: "2026-11-07T10:35"
cluster: "A. Country/buying guide"
market: "Uganda"
primaryKeyword: "dental clinic software Uganda"
tags:
  - dental clinic software Uganda
  - dental practice management Uganda
  - clinic software East Africa
---
```

- `title`, `description`, `date` and `author` are required. The build throws without them.
- House style: double-quoted scalars, block-sequence `tags`, and **no `# H1` in the body**
  (the page renders the H1 from `title`).
- The slug is the filename and becomes the URL. Kebab-case, keyword-shaped, and it must
  match the image directory name you used in step 3.
- `publishAt` is stripped and `date` is rewritten to the real date when the post goes live.
  Set `date` to the same day as `publishAt` so the file is valid if moved by hand.
- `cluster`, `market` and `primaryKeyword` are carried into the tracker spreadsheet.

### Scheduling the five

Pick **five distinct days** from the coming seven, at random. Give each post a different
time from this set: `08:10`, `10:35`, `12:50`, `14:25`, `16:40`. Two posts must never share
a day. Write the chosen day and time into `publishAt` in local time, no timezone suffix.

## Step 6: check your own work before finishing

Run these and fix anything they catch.

```bash
cd "$(git rev-parse --show-toplevel)"

# No em dashes anywhere.
grep -n "—" content/blog-queue/*.md

# Prose word count per post, expect 550 to 800. Drops frontmatter, image lines
# and link targets, which otherwise inflate the count by about 70.
for f in content/blog-queue/*.md; do
  echo "$(sed '1,/^---$/d;1,/^---$/d' "$f" | grep -v '^!\[' | sed -E 's/\]\([^)]*\)/]/g' | wc -w | tr -d ' ')  $f"
done

# At least two images per post, and every image file must exist.
grep -c '!\[' content/blog-queue/*.md
grep -ho '](/[^ )]*' content/blog-queue/*.md | sed 's/](//' | sort -u | while read -r p; do [ -f "public$p" ] || echo "MISSING public$p"; done

# In-text internal links per post, expect 3 to 5. Excludes the two images.
for f in content/blog-queue/*.md; do
  echo "$(grep -v '^!\[' "$f" | grep -o '](/[^)]*' | wc -l | tr -d ' ')  $f"
done

# Exactly one signup CTA per post, and never two links in one sentence.
grep -c 'app.cuspflow.co/signup' content/blog-queue/*.md
grep -nE '\]\([^)]*\)[^.!?]*\]\(' content/blog-queue/*.md

# No emoji.
grep -nP '[\x{1F300}-\x{1FAFF}\x{2600}-\x{27BF}]' content/blog-queue/*.md

# Banned vocabulary.
grep -niE "delve|leverage|robust|seamless|streamlin|unlock|elevate|harness|pivotal|crucial|\bvital\b|paramount|myriad|plethora|realm|tapestry|testament|game.chang|cutting.edge|state.of.the.art|holistic|synergy|bustling|ever-evolving|fast-paced|in today'?s|at its core|let'?s dive|in conclusion|when it comes to" content/blog-queue/*.md

# Nothing that must never appear.
grep -niE "HIPAA|GDPR|\bSMS\b|M-Pesa|Mpesa|Airtel|Paystack|Flutterwave|patient portal|mobile app|free onboarding session|data migration support|ZATCA" content/blog-queue/*.md
grep -nE '\$[0-9]|[0-9]+ ?(USD|dollars)|per month|/mo' content/blog-queue/*.md

# Every referenced image file must exist.
grep -ho '](/[^ )]*' content/blog-queue/*.md | sed 's/](//' | grep -E '\.(svg|webp|png)$' \
  | sort -u | while read -r i; do [ -f "public$i" ] || echo "MISSING public$i"; done

# Five distinct days, five distinct times.
grep -H 'publishAt' content/blog-queue/*.md
```

Then confirm the site still builds with the queue in place (it should ignore it entirely):

```bash
npm run build
```

Finally, verify the schedule: five posts, five different days, five different times.

### The guardrails those greps are enforcing

- **Never state a price, a plan price, or an annual discount figure.** Link to `/pricing`.
  Plan names are fine, numbers are not.
- Say "assisted onboarding" and "free, built-in data import tool". Never "free onboarding
  session", never "data migration support".
- Never imply feature gating. Every plan includes every feature, and branches are unlimited
  on every plan.
- **No HIPAA and no GDPR.** CuspFlow is not offered to the United States, Canada or Europe.
  Name POPIA for South Africa, the NDPA for Nigeria, the Data Protection Act for Kenya, or
  the DPDP Act for India, and only where accurate for that post's market.
- Never name the tech stack, hosting provider or database.
- **No SMS.** Retired July 2026. Reminders are WhatsApp with email fallback.
- No invented numbers, customers, clinics or quotes. Fetch and link, or leave it out.
- Mobile money is a recorded payment method with a per-clinic configurable provider list.
  **Never claim an M-Pesa, Airtel, Paystack or Flutterwave integration.**
- No patient portal and no native mobile app. Neither exists.
- Cluster C: competitor facts only from that competitor's own live public pages, fetched in
  this run. No competitor price comparisons, no disparagement, "alternatives to X" framing
  rather than a head-to-head verdict.
- For Saudi Arabia specifically: write e-invoicing as questions to ask a vendor. We do not
  integrate with ZATCA and must not imply we do.

## Step 7: update the ledger and commit the queue

1. In `docs/blog/TOPIC_BACKLOG.md`, set each of the five rows to `queued` and fill in the
   slug column.
2. Commit the queue and the images. Do **not** publish, and do **not** move anything into
   `content/blog/`: the publisher does that, one post at a time, on each post's own day.

```bash
cd "$(git rev-parse --show-toplevel)"
git add content/blog-queue public/blog docs/blog
git commit -m "content(blog): queue five posts for the week of <date>

Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>"
git push origin main
```

Pushing the queue is safe: those files are invisible to the build. It also means the drafts
are reviewable and editable right up until their publish day.

3. Report, in a few lines: the five titles, each one's publish day and time, and anything
   you skipped and why.
