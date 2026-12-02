import { cacheLife, cacheTag } from "next/cache";
import { TAGS, getBlogs, getLocations, getServiceDetail, getServiceSlugs } from "@/lib/data";
import { SITE_URL, absoluteUrl } from "@/lib/site";
import { classify, legacyHref, publishedSources } from "@/lib/legacy/engine";

/**
 * /sitemap.xml is a sitemap index pointing at one sitemap per page type, so Search Console reports
 * indexing separately for each type:
 *  - /sitemaps/pages.xml    homepage, core pages, guides, hubs, blog posts
 *  - /sitemaps/services.xml /services/* and the legacy service + "near me" pages
 *  - /sitemaps/areas.xml    one main page per area (/pest-control-andheri …) + unconsolidated DB locations
 * Redirected URLs (consolidated area pages, old .php URLs) and noindex pages are never listed.
 *
 * lastmod is only emitted when we have a real modification date — a fake "now" on every URL teaches
 * Google to ignore lastmod entirely.
 */

export type SitemapUrl = {
  loc: string;
  lastmod?: string;
  changefreq?: "daily" | "weekly" | "monthly" | "yearly";
  priority?: number;
  images?: { loc: string; title?: string }[];
  /** loc is already a final, correctly-encoded URL — don't re-encode it. */
  raw?: boolean;
};

const xmlEscape = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

/** Encode each path segment once (legacy slugs may already contain %20 / %27). */
function safeLoc(url: string) {
  try {
    const parsed = new URL(url);
    parsed.pathname = parsed.pathname
      .split("/")
      .map((segment) => encodeURIComponent(decodeURIComponent(segment)))
      .join("/");
    return parsed.toString();
  } catch {
    return url;
  }
}

export function renderUrlset(urls: SitemapUrl[]) {
  const hasImages = urls.some((u) => u.images?.length);
  const body = urls
    .map((u) => {
      const parts = [`<loc>${xmlEscape(u.raw ? u.loc : safeLoc(u.loc))}</loc>`];
      if (u.lastmod) parts.push(`<lastmod>${u.lastmod}</lastmod>`);
      if (u.changefreq) parts.push(`<changefreq>${u.changefreq}</changefreq>`);
      if (typeof u.priority === "number") parts.push(`<priority>${u.priority.toFixed(1)}</priority>`);
      for (const image of u.images ?? []) {
        parts.push(
          `<image:image><image:loc>${xmlEscape(safeLoc(image.loc))}</image:loc>${image.title ? `<image:title>${xmlEscape(image.title)}</image:title>` : ""}</image:image>`,
        );
      }
      return `<url>${parts.join("")}</url>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"${hasImages ? ' xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"' : ""}>
${body}
</urlset>
`;
}

export function renderSitemapIndex(locs: string[]) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${locs.map((loc) => `<sitemap><loc>${xmlEscape(loc)}</loc></sitemap>`).join("\n")}
</sitemapindex>
`;
}

export function xmlResponse(xml: string) {
  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
      "X-Robots-Tag": "noindex",
    },
  });
}

// ---------------------------------------------------------------- builders

export const STATIC_PAGES: SitemapUrl[] = [
  { loc: `${SITE_URL}/`, changefreq: "weekly", priority: 1.0, images: [{ loc: absoluteUrl("/banner.webp"), title: "Eco-Friendly Pests — pest control in Mumbai" }] },
  { loc: absoluteUrl("/services"), changefreq: "weekly", priority: 0.9 },
  { loc: absoluteUrl("/book-now"), changefreq: "monthly", priority: 0.8 },
  { loc: absoluteUrl("/about"), changefreq: "monthly", priority: 0.7 },
  { loc: absoluteUrl("/contact"), changefreq: "monthly", priority: 0.7 },
  { loc: absoluteUrl("/testimonials"), changefreq: "weekly", priority: 0.7 },
  { loc: absoluteUrl("/clients"), changefreq: "monthly", priority: 0.6 },
  { loc: absoluteUrl("/service-locations"), changefreq: "weekly", priority: 0.7 },
  { loc: absoluteUrl("/privacy-policy"), changefreq: "yearly", priority: 0.2 },
  { loc: absoluteUrl("/terms-and-conditions"), changefreq: "yearly", priority: 0.2 },
];

export async function servicesUrls(): Promise<SitemapUrl[]> {
  const slugs = await getServiceSlugs();
  const details = await Promise.all(slugs.map((slug) => getServiceDetail(slug)));
  const seen = new Set<string>();
  return details
    .filter((d): d is NonNullable<typeof d> => Boolean(d))
    .filter((d) => (seen.has(d.slug) ? false : (seen.add(d.slug), true)))
    .map((d) => ({
      loc: absoluteUrl(`/services/${d.slug}`),
      lastmod: d.updatedAt,
      changefreq: "monthly" as const,
      priority: 0.9,
      images: d.image ? [{ loc: absoluteUrl(d.image), title: d.content.imageAlt }] : undefined,
    }));
}

export async function locationUrls(): Promise<SitemapUrl[]> {
  const locations = (await getLocations()).filter((loc) => !loc.consolidated);
  return locations.map((loc) => ({
    loc: absoluteUrl(`/service-locations/${loc.slug}`),
    lastmod: loc.updatedAt,
    changefreq: "monthly" as const,
    priority: 0.7,
  }));
}

export async function blogUrls(): Promise<SitemapUrl[]> {
  const blogs = await getBlogs();
  // The blog index is only listed (and indexable) once there is at least one post.
  if (!blogs.length) return [];
  return [{ loc: absoluteUrl("/blog"), changefreq: "weekly" as const, priority: 0.6 }, ...blogs.map((blog) => ({
    loc: absoluteUrl(`/blog/${blog.slug}`),
    lastmod: blog.updatedAt ?? blog.createdAt,
    changefreq: "monthly" as const,
    priority: 0.6,
    images: blog.image ? [{ loc: absoluteUrl(blog.image), title: blog.title }] : undefined,
  }))];
}

const CORE_ALIASES = new Set(["about-us", "booknow", "contact", "services", "testimonials"]);

/** Published legacy pages by type (consolidated area pages and HTML sitemap pages are excluded). */
export function legacyUrls(kind: "pages" | "services" | "areas"): SitemapUrl[] {
  return publishedSources()
    .map(classify)
    .filter((c) => !CORE_ALIASES.has(c.decoded.toLowerCase()) && c.kind !== "html-sitemap")
    .filter((c) =>
      kind === "areas" ? c.kind === "local" : kind === "services" ? c.kind === "service" || c.kind === "keyword" : !["local", "service", "keyword"].includes(c.kind),
    )
    .map((c) => ({ loc: absoluteUrl(legacyHref(c.sourcePath)), changefreq: "monthly" as const, priority: kind === "areas" ? 0.7 : 0.6, raw: true }));
}

const dedupe = (urls: SitemapUrl[]) => {
  const seen = new Set<string>();
  return urls.filter((u) => (seen.has(u.loc) ? false : (seen.add(u.loc), true)));
};

export const SITEMAP_FILES = ["pages", "services", "areas"] as const;
export type SitemapFile = (typeof SITEMAP_FILES)[number];

export async function sitemapUrls(file: SitemapFile): Promise<SitemapUrl[]> {
  if (file === "pages") return dedupe([...STATIC_PAGES, ...legacyUrls("pages"), ...(await blogUrls())]);
  if (file === "services") return dedupe([...(await servicesUrls()), ...legacyUrls("services")]);
  return dedupe([...legacyUrls("areas"), ...(await locationUrls())]);
}

/**
 * Rendered sitemap XML, cached so search engines get it instantly instead of waiting for a database
 * rebuild on every fetch. Admin edits refresh it through the same tags as the pages.
 */
export async function cachedSitemapXml(file: SitemapFile): Promise<string> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.services, TAGS.locations, TAGS.blogs);
  return renderUrlset(await sitemapUrls(file));
}
