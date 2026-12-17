import { CATALOGUE, type EndpointMeta } from "@/data/catalogue";
import { hasPage, type PageIndex } from "@/lib/routes";
import type { Version } from "@/types/content";

/**
 * Finds the release that added the endpoint of a page: only the main page of a catalogue entry
 * says it, a sub-page ("captcha/verify") and a page outside the catalogue say nothing.
 *
 * @param slug - Page id in any version
 * @returns The release, such as "5.8.0", or undefined when the page is not an entry of its own
 */
export function addedIn(slug: string): string | undefined {
    return CATALOGUE.find((entry) => entry.slug === slug)?.added;
}

/**
 * Finds the version whose changelog holds a release: the major of the release, since each
 * changelog page lives in the version it belongs to. A release without a changelog page (the
 * versions before 4.0.0 have none) answers undefined.
 *
 * @param nav - Page index of the site
 * @param release - Release such as "5.8.0"
 * @returns The version that has the page "changelog/5.8.0", or undefined when none does
 */
export function changelogVersion(nav: PageIndex, release: string): Version | undefined {
    const version = `v${release.split(".")[0]}`;
    const known = (candidate: string): candidate is Version => Object.hasOwn(nav, candidate);

    return known(version) && hasPage(nav, version, `changelog/${release}`) ? version : undefined;
}

/**
 * Lists the catalogue entries that a release added, in catalogue order.
 *
 * @param release - Release such as "5.8.0"
 * @returns The entries whose added field is that release, empty for a release that added none
 */
export function addedBy(release: string): EndpointMeta[] {
    return CATALOGUE.filter((entry) => entry.added === release);
}
