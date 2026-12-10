import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, test } from "node:test";

import { NAV } from "@/data/nav";
import { isIndexed, LATEST, VERSIONS } from "@/data/versions";
import { RETIRED_MODIFIED, retiredEntries, retiredSitemap, sitemapEntries } from "@/lib/sitemap";
import type { Nav } from "@/types/nav";

// A release page of the latest version, the shape of a dotted page id
const RELEASE = Object.keys(NAV[LATEST]).find(
    (slug) => NAV[LATEST][slug].kind === "release",
) as string;

describe("sitemap entries", () => {
    const entries = sitemapEntries(NAV);
    const pages = VERSIONS.filter((v) => isIndexed(v.id)).reduce(
        (sum, v) => sum + Object.keys(NAV[v.id] ?? {}).length,
        0,
    );

    test("two homes, then one entry per page and language", () => {
        assert.equal(entries.length, 2 + 2 * pages);
        assert.equal(entries[0].url, "https://moxon.dev/");
        assert.equal(entries[1].url, "https://moxon.dev/fr/");
    });

    test("every URL is absolute, unique and ends with a slash", () => {
        const urls = entries.map((entry) => entry.url);
        assert.equal(new Set(urls).size, urls.length);
        for (const url of urls) assert.match(url, /^https:\/\/moxon\.dev\/(?:.*\/)?$/);
    });

    test("each entry lists both languages and x-default, itself included", () => {
        for (const entry of entries) {
            const languages = entry.alternates?.languages as Record<string, string>;
            assert.deepEqual(Object.keys(languages), ["en", "fr", "x-default"]);
            assert.equal(languages["x-default"], languages.en);
            assert.ok(Object.values(languages).includes(entry.url));
            assert.ok(languages.fr.startsWith("https://moxon.dev/fr/"));
            assert.ok(!languages.en.startsWith("https://moxon.dev/fr/"));
        }
    });

    test("only the latest version is listed, the older ones carry a noindex", () => {
        const older = VERSIONS.filter((v) => v.id !== LATEST);
        assert.ok(older.length > 0);
        for (const { id } of older) {
            assert.ok(!entries.some((entry) => entry.url.includes(`/${id}/`)), id);
        }
        assert.ok(entries.some((entry) => entry.url.includes(`/${LATEST}/`)));
    });

    test("a page gives its date, and a dotted release keeps its slash", () => {
        const hash = entries.find((entry) => entry.url === `https://moxon.dev/${LATEST}/hash/`);
        assert.equal(hash?.lastModified, NAV[LATEST].hash.updated);
        const release = entries.find(
            (entry) => entry.url === `https://moxon.dev/fr/${LATEST}/${RELEASE}/`,
        );
        assert.ok(release);
    });

    test("the homes carry the latest update of the latest version", () => {
        const dates = Object.values(NAV[LATEST]).map((page) => page.updated ?? "");
        assert.equal(entries[0].lastModified, dates.sort().at(-1));
    });

    test("a version without pages adds nothing", () => {
        const small = Object.fromEntries(
            VERSIONS.map((def) => [def.id, def.id === LATEST ? NAV[LATEST] : {}]),
        ) as Nav;
        const only = sitemapEntries(small);
        assert.equal(only.length, 2 + 2 * Object.keys(NAV[LATEST]).length);
    });
});

describe("retired sitemap", () => {
    const entries = retiredEntries(NAV);
    const pages = VERSIONS.filter((v) => !isIndexed(v.id)).reduce(
        (sum, v) => sum + Object.keys(NAV[v.id] ?? {}).length,
        0,
    );

    test("one entry per page and language of the versions that carry a noindex", () => {
        assert.ok(pages > 0);
        assert.equal(entries.length, 2 * pages);
        for (const { id } of VERSIONS.filter((v) => !isIndexed(v.id))) {
            assert.ok(
                entries.some((entry) => entry.url.includes(`/${id}/`)),
                id,
            );
        }
    });

    test("it lists nothing of the latest version and nothing of the main sitemap", () => {
        const listed = new Set(sitemapEntries(NAV).map((entry) => entry.url));
        for (const entry of entries) {
            assert.ok(!entry.url.includes(`/${LATEST}/`), entry.url);
            assert.ok(!listed.has(entry.url), entry.url);
        }
    });

    test("every URL is absolute, unique and ends with a slash, with the day of the noindex", () => {
        const urls = entries.map((entry) => entry.url);
        assert.equal(new Set(urls).size, urls.length);
        for (const entry of entries) {
            assert.match(entry.url, /^https:\/\/moxon\.dev\/(?:fr\/)?v\d+\/(?:.*\/)?$/);
            assert.equal(entry.lastModified, RETIRED_MODIFIED);
        }
        assert.match(RETIRED_MODIFIED, /^\d{4}-\d{2}-\d{2}$/);
    });

    test("the XML holds one url element per entry", () => {
        const xml = retiredSitemap(NAV);
        assert.ok(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns='));
        assert.ok(xml.endsWith("</urlset>\n"));
        assert.equal(xml.match(/<loc>/g)?.length, entries.length);
        assert.equal(xml.match(/<lastmod>/g)?.length, entries.length);
    });

    test("robots.txt names the sitemap and the retired one", () => {
        const robots = readFileSync("public/robots.txt", "utf8");
        assert.ok(robots.includes("Sitemap: https://moxon.dev/sitemap.xml\n"));
        assert.ok(robots.includes("Sitemap: https://moxon.dev/sitemap-retired.xml\n"));
    });
});
