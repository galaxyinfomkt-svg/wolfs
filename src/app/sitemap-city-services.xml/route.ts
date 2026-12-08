import { sitemapGroups } from "../sitemap";
import { sitemapResponse } from "../lib/sitemapXml";

export const dynamic = "force-static";

export function GET() {
  return sitemapResponse(sitemapGroups().cityServices);
}
