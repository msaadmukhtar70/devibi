import { BLOGS, BLOG_AUTHOR } from "./blog-posts.js";

export { BLOGS, BLOG_AUTHOR };

export const BLOG_CATEGORIES = [
  {
    slug: "saas-founders",
    name: "SaaS Founders",
    h1: "Blog for UK SaaS Founders",
    metaTitle: "SaaS Development Blog for UK Founders",
    description:
      "Practical guides for UK SaaS founders on MVP scope, web app costs, and sensible AI product decisions.",
    solutionHref: "/solutions/saas-founders",
    solutionLabel: "Custom SaaS Development for UK Founders",
  },
  {
    slug: "law-firms",
    name: "Law Firms",
    h1: "Legal Tech Blog for UK Law Firms",
    metaTitle: "Legal Tech Blog for UK Law Firms",
    description:
      "Guidance for UK law firms exploring client portals, document workflows, and practical legal software decisions.",
    solutionHref: "/solutions/law-firms",
    solutionLabel: "AI-Powered Software for UK Law Firms",
  },
  {
    slug: "real-estate",
    name: "Estate Agents",
    h1: "Property Tech Blog for UK Estate Agents",
    metaTitle: "Property Tech Blog for UK Estate Agents",
    description:
      "Advice for UK estate agents weighing up custom CRM platforms, portals, workflow automation, and software costs.",
    solutionHref: "/solutions/real-estate",
    solutionLabel: "Custom Software for UK Estate Agents and Property Firms",
  },
  {
    slug: "accounting-finance",
    name: "Accounting Firms",
    h1: "Blog for UK Accounting Firms",
    metaTitle: "Accounting Software Blog for UK Firms",
    description:
      "Practical writing for UK accounting firms looking at AI automation, reporting workflows, and client operations.",
    solutionHref: "/solutions/accounting-firms",
    solutionLabel: "AI Automation Tools for UK Accounting and Finance Firms",
  },
];

export const BLOG_CATEGORY_MAP = BLOG_CATEGORIES.reduce((acc, category) => {
  acc[category.slug] = category;
  return acc;
}, {});

export function getBlog(slug) {
  const blog = BLOGS.find((entry) => entry.slug === slug);
  if (!blog) return null;

  const categoryMeta = BLOG_CATEGORY_MAP[blog.category];

  return {
    ...blog,
    categoryMeta,
    categoryLabel: categoryMeta?.name || blog.category,
  };
}

export function getBlogsByCategory(slug) {
  return BLOGS.filter((blog) => blog.category === slug).map((blog) =>
    getBlog(blog.slug)
  );
}

export function getBlogCategory(slug) {
  return BLOG_CATEGORY_MAP[slug] || null;
}

export function getCategoryCounts() {
  return BLOG_CATEGORIES.map((category) => ({
    ...category,
    count: BLOGS.filter((blog) => blog.category === category.slug).length,
  }));
}

export const ALL_BLOGS = BLOGS.map((blog) => ({
  ...blog,
  categoryMeta: BLOG_CATEGORY_MAP[blog.category],
  categoryLabel: BLOG_CATEGORY_MAP[blog.category]?.name || blog.category,
}));
