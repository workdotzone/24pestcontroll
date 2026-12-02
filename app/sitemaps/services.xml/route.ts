import { cachedSitemapXml, xmlResponse } from "@/lib/sitemap";

export async function GET() {
  return xmlResponse(await cachedSitemapXml("services"));
}
