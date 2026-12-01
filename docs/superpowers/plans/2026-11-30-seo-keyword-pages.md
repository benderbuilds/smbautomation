# SEO Keyword Pages and Blog Restyle Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add four keyword landing pages, restyle the blog to the light glass system.

**Scope change (2026-11-30):** the user cancelled the em dash cleanup in blog posts. Task 7 is removed; `check:copy` keeps scanning only `app/` and `components/`.

**Architecture:** The new pages are `app/(site)/<slug>/page.tsx` routes built from the shared sections in `components/sections/Sections.tsx`, plus one new shared `Guide` section for long-form text. A `SOLUTIONS` list in `lib/solutions.ts` feeds the footer and sitemap, the way `INDUSTRIES` does. The blog keeps its data layer (`lib/posts.ts`, MDX) and gets new markup and styles.

**Tech Stack:** Next.js 14 App Router, CSS Modules with the `.site` glass tokens in `app/globals.css`, next-mdx-remote, Vitest (`lib/**/*.test.ts`).

**Spec:** `docs/superpowers/specs/2026-11-30-seo-keyword-pages-design.md`

## Global Constraints

- No em dashes in `app/` or `components/` (`npm run check:copy`). Existing blog posts are left as they are.
- Naming: the product is the **Front Desk Assistant**, made up of the **Chat Agent** and **Voice Agent**. The $797 plan is still called "Front Desk".
- (319) 255-2700 is labelled as the Voice Agent demo line. The public email is `HELLO_EMAIL` (hello@smbautomation.io).
- Trial copy: "No credit card required." Use `TRIAL_START_COPY` from `lib/booking.ts` for trial timing.
- No invented statistics, testimonials or client logos. No competitor named. The only claim about other services' pricing is the general one that many bill per minute or per call.
- Review-request copy is neutral ("Invites customers to leave an honest Google review…"). Emergency copy says the request is sent to the on-call team within a few minutes, and never promises a callback time.
- Every CTA uses the existing `BookingLink` / section components, so the `booking_cta_click` (`flow`, `location`) and `blog_cta_click` analytics events keep firing.
- Shared layout changes go in `Sections.tsx` / `Site.module.css`, never copied into a page.

## Review Focus

1. **Phone width (390px):** the new pages and blog posts must not scroll sideways. Markdown tables in posts (3 posts) scroll inside their own container. Test: Task 6 step 6 and Task 8 step 3.
2. **Every post still renders after the restyle:** markdown tables (3 posts) and blockquotes (4 posts) must look right in the new styles. Test: the production build in Task 8 renders all 85 posts, plus a browser check of a table post and a blockquote post.
3. **Duplicate metadata:** each new page needs its own title, description and canonical URL, or Google treats them as duplicates. Test: `lib/solutions.test.ts` in Task 1.
4. **Broken links:** every `SOLUTIONS` href needs a route and a sitemap entry. Test: `lib/solutions.test.ts` in Task 1.
5. **Blog CTA tracking:** the restyled `BlogCta` still fires `blog_cta_click` with `article_slug` and `variant`. Check: Task 6 step 6.

---

### Task 1: Guide section, solutions list, footer and sitemap

**Files:**
- Create: `lib/solutions.ts`, `lib/solutions.test.ts`
- Modify: `components/sections/Sections.tsx` (add `Guide`), `components/Site.module.css` (guide styles), `components/Footer.tsx` (Solutions column), `app/sitemap.ts`

**Interfaces:**
- Produces:
  - `SOLUTIONS: { href: string; label: string; title: string; description: string }[]` in `lib/solutions.ts`. Exact entries:
    - `/after-hours-answering-service`, "After-Hours Answering"
    - `/ai-receptionist-for-small-business`, "AI Receptionist"
    - `/ai-answering-service`, "AI Answering Service"
    - `/ai-phone-answering`, "AI Phone Answering"
    - `title` and `description` are each page's SEO title and meta description. Pages import them from here for their metadata, so they're unique and testable in one place.
  - `Guide({ kicker, title, children }: { kicker: string; title: React.ReactNode; children: React.ReactNode })` in `Sections.tsx`: a section with the shared `.head` heading and a readable prose column (about 70ch, Poppins h2/h3, Open Sans body, styled `ul`/`ol`, `strong`, links).

- [ ] **Step 1: Write the failing test** in `lib/solutions.test.ts`:
  - `every solution has a route`: for each entry, `fs.existsSync('app/(site)' + href + '/page.tsx')` is true.
  - `titles, descriptions and hrefs are unique`: `new Set(...).size === SOLUTIONS.length` for each field.
  - `descriptions fit search results`: each `description.length` is between 120 and 160, and each `title.length` is at most 60.
  - `sitemap lists every solution`: the text of `app/sitemap.ts` contains each href.
- [ ] **Step 2: Run** `npx vitest run lib/solutions.test.ts`. Expected: FAIL (module missing).
- [ ] **Step 3: Implement** `lib/solutions.ts`, the `Guide` component and its styles, a "Solutions" footer column reading `SOLUTIONS` (placed between Industries and Company), and the sitemap entries (priority 0.9, monthly). The route test keeps failing until Tasks 2 to 5 create the pages, so mark it `it.todo` here and switch it to `it` in Task 5.
- [ ] **Step 4: Run** `npx vitest run lib/solutions.test.ts && npx tsc --noEmit && npm run lint`. Expected: PASS (route test pending).
- [ ] **Step 5: Commit** `Add Guide section, solutions list, footer column and sitemap entries`.

### Task 2: After-hours answering service page

**Files:** Create `app/(site)/after-hours-answering-service/page.tsx`

**Interfaces:**
- Consumes: `SOLUTIONS[0]` for metadata, `Guide`, `ScenarioTabs`, and the section components (signatures as used in `app/(site)/industries/home-services/page.tsx`).

Angle: nights, weekends, holidays and emergency routing, compared with a traditional after-hours answering service. Main keywords: "answering service after-hours", "after hours answer service".

- [ ] **Step 1: Build the page** in this order: Hero (H1 contains "after-hours answering service"), WorksWith, Problem, Guide (600 to 900 words: what an after-hours answering service does, the AI vs. per-minute human comparison, what to route as urgent, how setup works), HowItWorks, Examples with 3 scenarios (overnight emergency, weekend booking, holiday question), Agents, Pricing (`locationPrefix="ah_"`), Compare (`hireLabel="Per-minute answering service"`), Team (`location="ah_team"`), FaqSection (6 questions, plus `JsonLd` with `faqSchema`), Closing (`location="ah_closing"`). Metadata: `title: { absolute: SOLUTIONS[0].title }`, the description, a canonical URL of `https://smbautomation.io` + href, and Open Graph tags.
- [ ] **Step 2: Run** `npx tsc --noEmit && npm run lint && npm run check:copy`. Expected: all pass.
- [ ] **Step 3: Check in the browser** at 1440px and 390px: no sideways scroll (`document.documentElement.scrollWidth === clientWidth`), and the tabs switch.
- [ ] **Step 4: Commit** `Add after-hours answering service page`.

### Task 3: AI receptionist for small business page

**Files:** Create `app/(site)/ai-receptionist-for-small-business/page.tsx`. Modify `content/blog/ai-receptionist-local-service-business.mdx` (add one in-text link to the new page, early in the post).

Angle: what an AI receptionist handles, and how it compares with hiring. Aimed at owners weighing a hire. No Examples section. Prefix `ar_`. Compare uses the default `hireLabel`. Otherwise the same section order and steps as Task 2: build, run checks, browser check, commit `Add AI receptionist for small business page`.

### Task 4: AI answering service page

**Files:** Create `app/(site)/ai-answering-service/page.tsx`

Angle: price and value, meaning a flat monthly plan instead of per-minute or per-call billing. The Guide includes a 6-item checklist for choosing a service. Main keywords: "ai answering service for small business", "answering service for small business cheap". No Examples section. Prefix `as_`. Compare uses `hireLabel="Per-minute answering service"`. Same steps as Task 2. Commit `Add AI answering service page`.

### Task 5: AI phone answering page

**Files:** Create `app/(site)/ai-phone-answering/page.tsx`. Modify `lib/solutions.test.ts` (switch the route test from `it.todo` to `it`).

Angle: how it works on your existing number, the call flow step by step, setup within 48 hours, and what it can and can't do. Main keywords: "ai phone answering", "ai phone service", "ai answer phone calls". Examples with 3 scenarios (new customer booking, existing customer question, call that needs a person: transfer). Prefix `pa_`. Same steps as Task 2, plus `npx vitest run lib/solutions.test.ts`, where all tests now pass. Commit `Add AI phone answering page`.

### Task 6: Blog restyle

**Files:**
- Modify: `app/(site)/blog/page.tsx`, `app/(site)/blog/page.module.css`, `app/(site)/blog/[slug]/page.tsx`, `app/(site)/blog/[slug]/page.module.css`, `components/BlogCta.tsx`, `components/BlogCta.module.css`
- Check: `app/(site)/blog/[slug]/opengraph-image.tsx` (update its colors and fonts only if it uses the old look)

**Interfaces:**
- Consumes: `getAllPosts(): PostMeta[]` and `getPostBySlug(slug): Post | null` from `lib/posts.ts`, unchanged. `Closing` from `Sections.tsx`.

- [ ] **Step 1: Blog index.** A page header in the hero style (kicker "Blog", Poppins H1, one-line lede), then a responsive grid of rounded glass cards, each a single link with the tag pill, date, title and excerpt. Keep the existing `metadata` export.
- [ ] **Step 2: Post page.**
  - At the top: a "Back to the blog" link, then the tag and date, then the H1.
  - The article in a column of about 70ch.
  - MDX element styles: h2, h3, p, ul, ol, li, strong, a, blockquote, hr, code. Tables go in a horizontally scrollable wrapper, so pass a `table` override in the MDXRemote `components` prop that wraps it in a `div` with `overflow-x: auto`.
  - `<Closing location="blog_closing" … />` at the end.
  - Keep the metadata and `generateStaticParams`.
- [ ] **Step 3: BlogCta** as a glass card: an orange "Start your free trial" `BookingLink` (flow `trial`) and a "Book a demo" link. Both keep calling `track('blog_cta_click', { article_slug: slug, variant })`.
- [ ] **Step 4: Check the OG image,** and restyle its colors and fonts to match if it's still on the old look.
- [ ] **Step 5: Run** `npx tsc --noEmit && npm run lint && npm run check:copy && npx vitest run`. Expected: all pass.
- [ ] **Step 6: Check in the browser:**
  - `/blog` at 1440px and 390px.
  - A post with a table (find one with `grep -l "^|" content/blog/*.mdx`) at 390px: the page doesn't scroll sideways and the table scrolls inside its own box.
  - Clicking the in-post CTA logs `blog_cta_click`, checked via the `track` call or the network panel.
- [ ] **Step 7: Commit** `Restyle the blog to the light glass system`.

### Task 8: Final verification and PR

- [ ] **Step 1:** `npx tsc --noEmit && npm run lint && npm run check:copy && npx vitest run`. Expected: all pass.
- [ ] **Step 2:** Production build in a repo copy. Expected: succeeds, and the route list includes the 4 new pages and the `/blog/[slug]` paths.
- [ ] **Step 3: Check in the browser:** the 4 new pages, `/blog` and 2 posts at 1440px and 390px, with no sideways scroll on any. The footer Solutions links resolve.
- [ ] **Step 4:** Update `README.md` routes (the 4 pages and the Solutions list) and push the branch `seo-keyword-pages`. Open a PR with a summary and test plan. Don't merge.
