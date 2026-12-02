import { renderUrlset, sitemapUrls, xmlResponse } from "@/lib/sitemap";

export async function GET() {
  return xmlResponse(renderUrlset(await sitemapUrls("services")));
}
