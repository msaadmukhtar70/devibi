# Devibi.com — Claude Code Agent Guidelines

## Overview

You are restructuring **devibi.com**, a UK-registered software development agency built with **Next.js** and **Tailwind CSS**. Work through this document phase by phase. Complete each phase fully before moving to the next. Read every existing file before editing it.

**Business context:**
- Agency: Devibi — web and mobile app development
- Registration: Northern Ireland, UK
- Differentiator: AI-powered web and mobile apps
- Geographic focus: UK only
- Primary ICP: B2B SaaS founders
- Secondary ICPs: UK law firms, UK estate agents, UK accounting firms

---

## How to Use These Docs

These guidelines are split across multiple files to stay within Claude Code's context limits.
Import the relevant file for the phase you are working on.

- @devibi-docs/design-system.md — Design tokens, components, consistency rules
- @devibi-docs/seo-accessibility.md — SEO rules, semantic HTML, accessibility, schema
- @devibi-docs/phases-1-to-5.md — Phase 1 (critical fixes) through Phase 5 (about page)
- @devibi-docs/phases-6-to-8.md — Phase 6 (blog) through Phase 8 (redirects) + file structure
- @devibi-docs/copy.md — All website copy (homepage, about, solutions pages)
- @devibi-docs/blog-content.md — All 6 blog posts with full structure

---

## Phase Order

Complete phases in this order. One phase per session.

1. Phase 1 — Critical fixes (team page, title tags, heading hierarchy, FAQ, robots.txt)
2. Phase 2 — Navigation restructure (header dropdown, footer, breadcrumbs)
3. Phase 3 — New solutions pages (saas-founders, law-firms, real-estate, accounting-firms)
4. Phase 4 — Homepage updates (H1, who-we-help section, meta)
5. Phase 5 — About page updates
6. Phase 6 — Blog infrastructure (categories, post template, fix existing posts)
7. Phase 7 — Schema and sitemap updates
8. Phase 8 — Redirects (next.config.js)
9. Phase 9 — Implement website copy from @devibi-docs/copy.md
10. Phase 10 — Implement blog posts from @devibi-docs/blog-content.md

---

## Session Prompt Template

Use this prompt at the start of each session:

> Read CLAUDE.md and @devibi-docs/phases-1-to-5.md. Implement Phase [N] only. Read every file before editing it. Stop when Phase [N] checklist is complete.Replace `phases-1-to-5.md` with the relevant file for Phase 6+:- Phases 6–8: `@devibi-docs/phases-6-to-8.md` Phase 9: `@devibi-docs/copy.md` Phase 10: `@devibi-docs/blog-content.md`

Always also import the design system when building UI:
> Also read @devibi-docs/design-system.md before writing any JSX/TSX.

---

## Quality Checklist

### Phase 1 — Critical Fixes
- [ ] Team page — all fake names removed, new content in place
- [ ] Title tag double-branding fixed on all pages (grep verified)
- [ ] Blog post heading hierarchy fixed (H1 → H2 → H3, no duplicate H1/H2)
- [ ] Stat blocks changed from heading tags to styled paragraphs
- [ ] FAQ accordion — `aria-expanded` and `aria-controls` implemented
- [ ] Video play button changed from `<div>` to `<button>` with `aria-label`
- [ ] UK trust signal added to footer
- [ ] `lang="en-GB"` on `<html>` tag
- [ ] All external `target="_blank"` links have `rel="noopener noreferrer"`
- [ ] robots.txt updated (Host directive removed, /team removed from Disallow)

### Phase 2 — Navigation
- [ ] Solutions dropdown live with 4 items + descriptors
- [ ] Services mega menu live with 3 columns
- [ ] Navigation has `aria-label="Main navigation"`
- [ ] Dropdown triggers have `aria-expanded` and `aria-haspopup`
- [ ] Footer updated with 4 columns
- [ ] Footer has UK registration line
- [ ] Breadcrumb component created and added to all interior pages
- [ ] Mobile navigation tested and working for all new items

### Phase 3 — Solutions Pages
- [ ] /solutions page live
- [ ] /solutions/saas-founders live — content, meta, schema, breadcrumb, internal links
- [ ] /solutions/law-firms live — content, meta, schema, breadcrumb, internal links
- [ ] /solutions/real-estate live — content, meta, schema, breadcrumb, internal links
- [ ] /solutions/accounting-firms live — content, meta, schema, breadcrumb, internal links
- [ ] OG images created and referenced for all 4 solutions pages

### Phase 4 — Homepage
- [ ] H1 updated for dual audience
- [ ] Meta title and description updated
- [ ] "Who We Work With" section added with 4 cards
- [ ] All 4 solutions pages linked from homepage

### Phase 5 — About Page
- [ ] H1 fixed (not "About Us")
- [ ] Meta updated
- [ ] Fake team references removed
- [ ] Real leadership/team content added

### Phase 6 — Blog
- [ ] Blog uses `/blogs/` path consistently (not `/blog/`)
- [ ] 4 category pages created at `/blogs/category/[slug]`
- [ ] All 3 existing posts assigned to `saas-founders` category
- [ ] All 3 existing posts have real author name
- [ ] BlogPosting schema updated with author field on all posts
- [ ] Heading hierarchy fixed on all 3 posts
- [ ] Internal links added to existing posts (solutions page + service page)

### Phase 7 — Schema & Sitemap
- [ ] Organization schema on homepage (with UK address)
- [ ] Service schema on all solutions pages
- [ ] BreadcrumbList schema on all interior pages
- [ ] BlogPosting schema with author on all blog posts
- [ ] FAQPage schema on all pages with FAQ sections
- [ ] sitemap.xml updated with all new pages (www prefix)
- [ ] /team removed from sitemap if redirected

### Phase 8 — Redirects
- [ ] /team → /about redirect live (301)
- [ ] /insights → /blogs redirect live if needed

### SEO — All Pages
- [ ] Every page has unique title tag (50-60 chars, format: [Title] | Devibi)
- [ ] Every page has unique meta description (150-160 chars)
- [ ] Every page has canonical tag pointing to https://www. version
- [ ] Every page has OG tags (title, description, url, image, locale: en_GB)
- [ ] Every page has Twitter card tags
- [ ] No orphan pages (every page linked from at least one other)

### Design Consistency
- [ ] All new pages use `colorOrangyRed`, `colorLinenRuffle`, `colorCodGray` tokens only
- [ ] All headings use `font-raleway`
- [ ] All body text uses `font-dmSans`
- [ ] All buttons use defined button patterns (3 variants only)
- [ ] All images use Next.js `<Image>` component
- [ ] Hero images have `priority` prop
- [ ] JOS animation classes applied to below-fold content
- [ ] No animation on above-fold hero content

### Accessibility
- [ ] All icon-only interactive elements have `aria-label`
- [ ] All images have appropriate alt text (or empty alt + role="presentation" for decorative)
- [ ] Focus rings visible on all interactive elements
- [ ] Colour contrast verified on all text/background combinations
- [ ] Semantic HTML structure correct on all pages (header > main > sections > footer)
- [ ] No heading levels skipped on any page
- [ ] One H1 per page, every page
- [ ] `<ul>/<li>` used for all list content
