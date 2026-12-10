import type { MetadataRoute } from "next";

import { isIndexed, VERSIONS } from "@/data/versions";
import { localePath, routing } from "@/i18n/routing";
import { absoluteUrl, href } from "@/lib/routes";
import type { Lang } from "@/types/content";
import type { Nav } from "@/types/nav";

// Languages of the site, English first: the x-default alternate is the English URL
const LANGS: readonly Lang[] = routing.locales;

/**
 * Gives the absolute URL of a page in every language.
 *
 * @param path - Site path of the page in a language
 * @returns One absolute URL per language
 */
function urlsOf(path: (lang: Lang) => string): Record<Lang, string> {
    return { en: absoluteUrl(path("en")), fr: absoluteUrl(path("fr")) };
}

/**
 * Builds one sitemap entry per language of a page, each with the hreflang alternates of the
 * same page and, when known, its update date.
 *
 * @param urls - Absolute URL of the page in each language
 * @param modified - ISO date of the last update of the page, undefined when unknown
 * @returns The entries of the page, in language order
 */
function pageEntries(urls: Record<Lang, string>, modified?: string): MetadataRoute.Sitemap {
    const languages = { en: urls.en, fr: urls.fr, "x-default": urls.en };
    return LANGS.map((lang) => ({
        url: urls[lang],
        lastModified: modified,
        alternates: { languages },
    }));
}

/**
 * Finds the most recent update date of the latest version, the date of the home pages.
 *
 * @param nav - Navigation index, whose pages carry their update date
 * @returns The latest ISO date among the pages of the latest version, undefined when none has one
 */
function latestUpdate(nav: Nav): string | undefined {
    const dates = Object.values(nav[VERSIONS[0].id] ?? {}).flatMap((page) =>
        page.updated ? [page.updated] : [],
    );
    return dates.sort().at(-1);
}

/**
 * Lists the pages of the sitemap: the two homes, then every documentation page of the versions
 * that a search engine may list (the latest) in both languages; the other versions carry a
 * noindex and stay out. Legacy URLs are not listed, they are redirect files.
 *
 * @param nav - Navigation index of the published pages (the generated NAV module)
 * @returns The entries in a stable order: homes, then versions newest first, pages by id
 */
export function sitemapEntries(nav: Nav): MetadataRoute.Sitemap {
    const entries = pageEntries(
        urlsOf((lang) => localePath(lang)),
        latestUpdate(nav),
    );
    for (const { id: version } of VERSIONS) {
        if (!isIndexed(version)) continue;
        for (const [id, page] of Object.entries(nav[version] ?? {})) {
            entries.push(
                ...pageEntries(
                    urlsOf((lang) => href(lang, version, id)),
                    page.updated,
                ),
            );
        }
    }
    return entries;
}

// Day the older versions got their noindex, the lastmod that asks a crawler to fetch them again
export const RETIRED_MODIFIED = "2026-12-10";

/**
 * Lists the pages of the versions that carry a noindex, in both languages, each with the day the
 * noindex was added. The retired sitemap offers them to the crawlers for a while, so that the
 * pages are fetched again and leave the index sooner; delete it once they are gone.
 *
 * @param nav - Navigation index of the published pages (the generated NAV module)
 * @returns One entry per page and language, versions oldest first, pages by id
 */
export function retiredEntries(nav: Nav): { url: string; lastModified: string }[] {
    const entries: { url: string; lastModified: string }[] = [];
    for (const { id: version } of [...VERSIONS].reverse()) {
        if (isIndexed(version)) continue;
        for (const id of Object.keys(nav[version] ?? {})) {
            for (const lang of LANGS) {
                entries.push({
                    url: absoluteUrl(href(lang, version, id)),
                    lastModified: RETIRED_MODIFIED,
                });
            }
        }
    }
    return entries;
}

/**
 * Writes the retired sitemap as XML: a url element with its loc and lastmod per page, no
 * alternates since a noindex page needs none.
 *
 * @param nav - Navigation index of the published pages (the generated NAV module)
 * @returns The XML document, ending with a line break
 */
export function retiredSitemap(nav: Nav): string {
    const urls = retiredEntries(nav).map(
        (entry) => `<url><loc>${entry.url}</loc><lastmod>${entry.lastModified}</lastmod></url>`,
    );
    return [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...urls,
        "</urlset>",
        "",
    ].join("\n");
}
