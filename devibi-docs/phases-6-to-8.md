# Devibi — Phases 6 to 8 + File Structure
# Phase 6: Blog Infrastructure, Phase 7: Schema & Sitemap, Phase 8: Redirect Map

---

## PHASE 6: Blog Infrastructure

### 6.1 Blog URL Pattern
**Important:** The existing blog uses `/blogs/` (plural) as base path. All new blog pages must follow this pattern:
- Blog index: `/blogs`
- Blog post: `/blogs/[slug]`
- Blog category: `/blogs/category/[slug]`

Do NOT create `/blog/` (singular) routes. Use `/blogs/` consistently everywhere.

### 6.2 Create Blog Category Pages
Create at `/blogs/category/[slug]/page.tsx` for each:

| Slug | H1 | Meta Title |
|---|---|---|
| `saas-founders` | Blog for UK SaaS Founders | SaaS Development Blog for UK Founders \| Devibi |
| `law-firms` | Legal Tech Blog for UK Law Firms | Legal Tech Blog for UK Law Firms \| Devibi |
| `real-estate` | Property Tech Blog for UK Estate Agents | Property Tech Blog for UK Estate Agents \| Devibi |
| `accounting-finance` | Accounting Software Blog for UK Firms | Accounting Software Blog for UK Firms \| Devibi |

Each category page must:
1. List all posts in that category
2. Link back to relevant Solutions page in the description section
3. Include BreadcrumbList schema: Home → Blog → [Category]
4. Have a canonical tag

### 6.3 Fix Existing Blog Posts
For all 3 existing posts (`mvp-go-to-market-strategy`, `saas-pricing-playbook`, `practical-ai-wins-for-saas`):

1. Assign to category: `saas-founders`
2. Fix heading hierarchy: H1 → H2 → H3 (see Phase 1.3)
3. Add real author name (replace company-only attribution)
4. Update BlogPosting schema to include `author` field
5. Add internal link to `/solutions/saas-founders` within post body
6. Verify canonical points to `/blogs/[slug]` (not `/blog/[slug]`)

### 6.4 Blog Post Template
Every new post must use this template:

```tsx
import type { Metadata } from 'next'
import { Breadcrumb } from '@/components/Breadcrumb'

export const metadata: Metadata = {
  title: '[Post Title] | Devibi',
  description: '[150-160 chars]',
  alternates: { canonical: 'https://www.devibi.com/blogs/[slug]' },
  openGraph: {
    title: '[Post Title] | Devibi',
    description: '[Description]',
    url: 'https://www.devibi.com/blogs/[slug]',
    siteName: 'Devibi',
    locale: 'en_GB',
    type: 'article',
    publishedTime: '[YYYY-MM-DD]',
    authors: ['[Author Name]'],
    images: [{ url: 'https://www.devibi.com/og/[slug].jpg', width: 1200, height: 630 }],
  },
}

const blogPostJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: '[Post Title — must match H1 exactly]',
  description: '[Meta description]',
  datePublished: '[YYYY-MM-DD]',
  dateModified: '[YYYY-MM-DD]',
  author: {
    '@type': 'Person',
    name: '[Real Author Name]',
    url: 'https://www.devibi.com/about',
  },
  publisher: {
    '@type': 'Organization',
    name: 'Devibi',
    logo: { '@type': 'ImageObject', url: 'https://www.devibi.com/logo.png' },
  },
  image: 'https://www.devibi.com/og/[slug].jpg',
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.devibi.com/blogs/[slug]' },
}
```

Post body structure:
```
H1: [Post Title — matches metadata.title minus "| Devibi"]
<p class="article-intro">: [Opening paragraph — contains primary keyword within first 100 words]
H2: [First major section]
  [body paragraphs, lists]
  H3: [Sub-section if needed]
H2: [Second major section]
...
H2: Key Takeaways
  <ul>: [3-5 bullet points]

[Related Posts section]
H2: Related Reading
<ul>: [2-3 links to related posts]

[CTA section]
<aside>:
  <p>: [1-2 sentences relevant to post topic]
  <a href="/contact">: Book a free 30-minute call →
```

---

## PHASE 7: Schema & Sitemap

### 7.1 Update sitemap.xml
Add all new pages. Full additions:

```xml
<!-- Homepage — ensure www version -->
<url>
  <loc>https://www.devibi.com/</loc>
  <priority>1.0</priority>
  <changefreq>weekly</changefreq>
</url>

<!-- Solutions index -->
<url>
  <loc>https://www.devibi.com/solutions</loc>
  <priority>0.8</priority>
  <changefreq>monthly</changefreq>
</url>

<!-- Solutions pages -->
<url>
  <loc>https://www.devibi.com/solutions/saas-founders</loc>
  <priority>0.9</priority>
  <changefreq>monthly</changefreq>
</url>
<url>
  <loc>https://www.devibi.com/solutions/law-firms</loc>
  <priority>0.9</priority>
  <changefreq>monthly</changefreq>
</url>
<url>
  <loc>https://www.devibi.com/solutions/real-estate</loc>
  <priority>0.9</priority>
  <changefreq>monthly</changefreq>
</url>
<url>
  <loc>https://www.devibi.com/solutions/accounting-firms</loc>
  <priority>0.9</priority>
  <changefreq>monthly</changefreq>
</url>

<!-- Blog categories -->
<url>
  <loc>https://www.devibi.com/blogs/category/saas-founders</loc>
  <priority>0.7</priority>
  <changefreq>weekly</changefreq>
</url>
<url>
  <loc>https://www.devibi.com/blogs/category/law-firms</loc>
  <priority>0.7</priority>
  <changefreq>weekly</changefreq>
</url>
<url>
  <loc>https://www.devibi.com/blogs/category/real-estate</loc>
  <priority>0.7</priority>
  <changefreq>weekly</changefreq>
</url>
<url>
  <loc>https://www.devibi.com/blogs/category/accounting-finance</loc>
  <priority>0.7</priority>
  <changefreq>weekly</changefreq>
</url>
```

Remove `/team` from sitemap if being redirected to `/about`.
Ensure all existing URLs use `https://www.devibi.com` (www prefix).

---

## PHASE 8: Redirect Map

Implement as 301 redirects in `next.config.js`:

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // Team page — fix fake team members
      {
        source: '/team',
        destination: '/about',
        permanent: true, // 301
      },
      // Ensure /insights redirects to /blogs if old URL exists
      {
        source: '/insights',
        destination: '/blogs',
        permanent: true,
      },
      // Ensure /insights/:slug redirects to /blogs/:slug
      {
        source: '/insights/:slug',
        destination: '/blogs/:slug',
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig
```

**Do NOT change existing service page URLs** — they are indexed. Only redirect pages being removed or renamed.

---

## FILE STRUCTURE

```
app/
├── layout.tsx                           UPDATE: lang="en-GB"
├── page.tsx                             UPDATE: hero, who-we-help section, meta
├── about/page.tsx                       UPDATE: H1, meta, content
├── contact/page.tsx                     no changes
├── pricing/page.tsx                     UPDATE: fix title tag
├── faq/page.tsx                         UPDATE: fix FAQ accordion component
├── team/page.tsx                        UPDATE: replace fake names with work-with-us content
├── portfolio/[slug]/page.tsx            no changes
├── services/[slug]/page.tsx             UPDATE: add solutions links, fix stat headings
├── solutions/                           NEW
│   ├── page.tsx
│   ├── saas-founders/page.tsx
│   ├── law-firms/page.tsx
│   ├── real-estate/page.tsx
│   └── accounting-firms/page.tsx
├── blogs/
│   ├── page.tsx                         UPDATE: add category links
│   ├── category/                        NEW
│   │   ├── saas-founders/page.tsx
│   │   ├── law-firms/page.tsx
│   │   ├── real-estate/page.tsx
│   │   └── accounting-finance/page.tsx
│   └── [slug]/page.tsx                  UPDATE: author, category, heading fix, schema
components/
├── Breadcrumb.tsx                       NEW
├── FAQAccordion.tsx                     NEW (accessible version)
├── navigation/
│   ├── Header.tsx                       UPDATE: solutions + services dropdowns
│   └── Footer.tsx                       UPDATE: 4-column layout
public/
├── robots.txt                           UPDATE
├── sitemap.xml                          UPDATE
└── og/                                  NEW folder
    ├── saas-founders.jpg                NEW (1200x630)
    ├── law-firms.jpg                    NEW (1200x630)
    ├── real-estate.jpg                  NEW (1200x630)
    └── accounting-firms.jpg             NEW (1200x630)
next.config.js                           UPDATE: add redirects
```
