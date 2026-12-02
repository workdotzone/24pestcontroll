import { SITE_URL } from "@/lib/site";
import { SITEMAP_FILES, renderSitemapIndex, xmlResponse } from "@/lib/sitemap";

/** Sitemap index: one child sitemap per page type (see lib/sitemap.ts). */
export function GET() {
  return xmlResponse(renderSitemapIndex(SITEMAP_FILES.map((file) => `${SITE_URL}/sitemaps/${file}.xml`)));
}
