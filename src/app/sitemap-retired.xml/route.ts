import { NAV } from "@/data/nav";
import { retiredSitemap } from "@/lib/sitemap";

// The export writes sitemap-retired.xml once, at build time
export const dynamic = "force-static";

/**
 * Builds /sitemap-retired.xml: the pages of the versions that carry a noindex, offered to the
 * crawlers for a while so that they fetch the noindex and drop the pages.
 *
 * @returns The XML sitemap of the retired pages
 */
export function GET(): Response {
    return new Response(retiredSitemap(NAV), {
        headers: { "Content-Type": "application/xml; charset=utf-8" },
    });
}
