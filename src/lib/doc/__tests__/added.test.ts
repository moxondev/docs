import assert from "node:assert/strict";
import { describe, test } from "node:test";

import { CATALOGUE } from "@/data/catalogue";
import { NAV } from "@/data/nav";
import { addedBy, addedIn, changelogVersion } from "@/lib/doc/added";

const RELEASE = /^\d+\.\d+\.\d+$/;

describe("release that added an endpoint", () => {
    test("every entry names a release of the major it starts in", () => {
        for (const entry of CATALOGUE) {
            assert.match(entry.added, RELEASE, entry.slug);
            const major = Number(entry.added.split(".")[0]);
            const since = Number(entry.since.slice(1));
            assert.equal(Math.max(major, 1), since, `${entry.slug} added in ${entry.added}`);
        }
    });

    test("every release from 4.0.0 on has its changelog page", () => {
        for (const entry of CATALOGUE) {
            const [major] = entry.added.split(".").map(Number);
            if (major < 4) continue;
            assert.ok(changelogVersion(NAV, entry.added), `${entry.slug}: ${entry.added}`);
        }
    });

    test("the changelog of an endpoint names it in the version that holds the page", () => {
        assert.equal(changelogVersion(NAV, "5.8.0"), "v5");
        assert.equal(changelogVersion(NAV, "6.5.0"), "v6");
        assert.equal(changelogVersion(NAV, "4.3.0"), "v4");
    });

    test("a release before 4.0.0 or unknown has no changelog page", () => {
        assert.equal(changelogVersion(NAV, "2.7.0"), undefined);
        assert.equal(changelogVersion(NAV, "0.1.0"), undefined);
        assert.equal(changelogVersion(NAV, "9.0.0"), undefined);
        assert.equal(changelogVersion(NAV, "5.99.0"), undefined);
    });

    test("only the main page of an entry says its release", () => {
        assert.equal(addedIn("contrast"), "6.5.0");
        assert.equal(addedIn("plate"), "6.6.0");
        assert.equal(addedIn("hash"), "2.0.0");
        assert.equal(addedIn("captcha/verify"), undefined);
        assert.equal(addedIn("changelog/6.5.0"), undefined);
    });

    test("a release lists the endpoints it added, in catalogue order", () => {
        assert.deepEqual(
            addedBy("5.8.0").map((entry) => entry.slug),
            ["base", "diff", "read", "semver", "uuid"],
        );
        assert.deepEqual(
            addedBy("6.5.0").map((entry) => entry.slug),
            ["contrast"],
        );
        assert.deepEqual(
            addedBy("6.6.0").map((entry) => entry.slug),
            ["plate"],
        );
        assert.deepEqual(addedBy("5.4.0"), []);
    });
});
