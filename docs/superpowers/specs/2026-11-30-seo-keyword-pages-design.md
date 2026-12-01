# SEO keyword landing pages and blog restyle: design

Date: 2026-11-30. Branch: `seo-keyword-pages`.

## Why

smbautomation.io ranks for 6 keywords, none in the top 10. The AI SEO Tool's keyword gap (Graphed project `ai-seo-tool`, project 1, gap job 3) found four buyer searches the site can realistically win. Volume, difficulty and cost per click are DataForSEO estimates.

| Page | Main keyword | Searches/mo | Difficulty | Cost per click |
|---|---|---|---|---|
| `/after-hours-answering-service` | answering service after-hours, after hours answer service | 1,600 each | 0–1 | $150 |
| `/ai-receptionist-for-small-business` | ai receptionist for small business | 3,600 | 31 | $62 |
| `/ai-answering-service` | ai answering service for small business (+ "cheap") | 390 + 140 | 29 / 0 | $92–105 |
| `/ai-phone-answering` | ai phone answering, ai phone service, ai answer phone calls | 390 / 140 / 90 | 29 | $54–145 |

Success: each page is indexed and starts ranking for its keyword, and searchers who land there start a trial or book a demo.

## Approaches

- **A. Landing pages on the shared sections (picked by the user).** They match the redesigned site and what Google ranks for buyer searches.
- B. Blog posts. Faster, but weaker for buyer searches, and the blog still has the old look.
- C. A mix of landing pages and comparison articles. Two formats to maintain, for little gain.

## Design

Each page is a route in `app/(site)/` built from `components/sections/Sections.tsx`, in the same order as the industry pages:

1. Hero: keyword-led headline, the page's own example call or chat, and both CTAs.
2. Works-with strip.
3. Problem.
4. **Guide (new shared section):** 600 to 900 words of plain, scannable text with H2s, written only for that page's search. This is the main thing that sets each page apart.
5. How it works.
6. See it work: 3 example calls, only where they add something (after-hours and phone answering).
7. The two agents.
8. Pricing.
9. Compare: rows specific to the page (for example, a per-minute answering service vs. SMB Automation).
10. Who you work with.
11. FAQ: 5 or 6 page-specific questions, with FAQ schema.
12. Closing CTA.

Each page has a different angle so Google doesn't treat them as duplicates:

- **After-hours answering service:** nights, weekends, holidays and emergency routing. Compared with a traditional after-hours answering service.
- **AI receptionist for small business:** what it is, what it handles, and how it compares with hiring. Aimed at owners weighing a hire.
- **AI answering service:** price and value. A flat monthly plan instead of per-minute or per-call billing. Includes a short checklist for choosing a service.
- **AI phone answering:** how it works on your existing number, the call flow, setup within 48 hours, and what it can and can't do.

Linking: a new "Solutions" footer column lists the four pages (via a list in `lib/`, as `INDUSTRIES` does). All four go in `app/sitemap.ts`. The existing post `ai-receptionist-local-service-business` links to the AI receptionist page. Each page has its own title, description, canonical URL and Open Graph tags.

## Blog restyle (added 2026-11-30)

The blog (`/blog` and `/blog/[slug]`) still uses the old square Barlow look. Restyle it to the light glass system so it matches the rest of the site:

- **Index:** a page header in the hero style, and posts as rounded glass cards with the tag, date, title and excerpt.
- **Post page:**
  - a readable column (about 70 characters per line) with Poppins headings and Open Sans body text
  - restyled lists, tables, blockquotes and links
  - date and tag at the top, and a link back to the blog
  - `BlogCta` as a glass card with the orange trial button and a demo link
  - the shared closing CTA at the end
- **Files:** `app/(site)/blog/page.tsx`, `app/(site)/blog/[slug]/page.tsx`, their stylesheets, and `components/BlogCta.*`. Check the post Open Graph image and update it if it uses the old look.
- **Unchanged:** post URLs and the analytics events (`blog_cta_click`).

## Em dash cleanup in posts (cancelled 2026-11-30)

Cancelled by the user. Posts keep their existing em dashes, and `check:copy` keeps scanning only `app/` and `components/`. The original note follows for the record.


The 85 posts in `content/blog/` contain about 2,770 em dashes, and `check:copy` never scanned them. Rewrite each one to fit its sentence: a comma, period, colon or parentheses. Never use a blind find-and-replace, because many become bad grammar. Also cover `--` used as a dash. Leave the wording otherwise unchanged. Extend `scripts/check-copy.js` to scan `content/blog/*.mdx`, so em dashes can't come back.

## Constraints

- No em dashes (`check:copy`).
- Naming: Front Desk Assistant, made up of the Chat Agent and Voice Agent. (319) 255-2700 is the Voice Agent demo line. Email is hello@.
- Trial copy: "No credit card required."
- No invented statistics, testimonials or client logos.
- No competitors named, and no claims about other services' prices beyond the general point that many bill per minute or per call.
- Review-request copy stays neutral. Emergency copy says the request is sent to on-call within minutes, never promises a callback time.

## Non-goals

Rewriting blog post content beyond the em dash cleanup. Paid ads. Rank tracking (it's offered separately and costs credits).

## Left to the builder

Exact copy, example-call scripts and FAQ wording, within the angles and rules above. The Guide section's styling follows the existing glass tokens.
