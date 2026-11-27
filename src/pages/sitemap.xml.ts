import type { APIRoute } from "astro";
import { getPostSlugs, getKeySlugs } from "../lib/posts";

const SITE = "https://clavitus.ch";

/**
 * Build-time sitemap. Generated from the same source of truth as the
 * `/post/<slug>` routes (see `src/lib/posts.ts`) so it never goes stale
 * when posts or keys are added.
 *
 * Intentionally excludes the easter-egg pages (`/easteregg`, `/wp-admin`)
 * and the 404 page — they are not real content.
 */
export const GET: APIRoute = () => {
  const slugs = [...getPostSlugs(), ...getKeySlugs()];
  const urls = [
    `${SITE}/`,
    `${SITE}/impressum`,
    ...slugs.map((slug) => `${SITE}/post/${slug}`),
  ];

  const body = urls
    .map((loc) => `  <url>\n    <loc>${loc}</loc>\n  </url>`)
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
