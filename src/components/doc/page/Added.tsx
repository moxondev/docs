import Link from "next/link";
import { useTranslations } from "next-intl";

import { NAV } from "@/data/nav";
import { addedIn, changelogVersion } from "@/lib/doc/added";
import type { DocContext } from "@/lib/doc/context";
import { href } from "@/lib/routes";

export interface AddedProps {
    ctx: DocContext;
}

/**
 * Words that say which release added the endpoint of a page, as a link to the changelog of that
 * release when the site has one and as plain text for the releases before 4.0.0. Nothing for a
 * page that is not the main page of a catalogue entry. The caller sets the place and the tone.
 *
 * @param ctx - Context of the page: its id, its version and its language
 */
export function Added({ ctx }: AddedProps) {
    const t = useTranslations("endpoint");
    const release = addedIn(ctx.id);
    if (!release) return null;

    const text = t("added", { version: release });
    const version = changelogVersion(NAV, release);

    return version ? (
        <Link href={href(ctx.lang, version, `changelog/${release}`)} className="prose-link">
            {text}
        </Link>
    ) : (
        <span>{text}</span>
    );
}
