import Link from "next/link";
import { useTranslations } from "next-intl";
import { Fragment } from "react";

import { Inline } from "@/components/doc/blocks/Inline";
import { NAV } from "@/data/nav";
import { addedBy } from "@/lib/doc/added";
import { type DocContext, NEW_TAB_ID } from "@/lib/doc/context";
import { hasPage, href, linkAttrs } from "@/lib/routes";

export interface ReleaseProps {
    ctx: DocContext;
}

const EM_DASH = String.fromCodePoint(0x2014);

/**
 * Release line of a changelog page: the API version as a link to its GitHub release, an em dash
 * and the summary, then, when the release added endpoints, their names as links to their pages.
 * That list comes from the catalogue, so it cannot drift from the pages.
 *
 * @param ctx - Context of the page, whose release data is printed; nothing without one
 */
export function Release({ ctx }: ReleaseProps) {
    const t = useTranslations("changelog");
    const { release } = ctx.page;
    if (!release) return null;

    const added = addedBy(release.version).filter((entry) => hasPage(NAV, ctx.version, entry.slug));

    return (
        <>
            <p className="text-[16px]/[1.65] text-text">
                <strong className="font-semibold text-ink">
                    <a
                        {...linkAttrs(release.url)}
                        aria-describedby={NEW_TAB_ID}
                        className="prose-link"
                    >
                        {t("apiVersion", { version: release.version })}
                    </a>
                </strong>{" "}
                {EM_DASH} <Inline text={release.summary} ctx={ctx} />
            </p>
            {added.length > 0 ? (
                <p className="text-[16px]/[1.65] text-text">
                    <strong className="font-semibold text-ink">{t("endpointsAdded")}</strong>{" "}
                    {added.map((entry, index) => (
                        <Fragment key={entry.slug}>
                            {index > 0 ? ", " : null}
                            <Link
                                href={href(ctx.lang, ctx.version, entry.slug)}
                                className="prose-link"
                            >
                                {entry.name}
                            </Link>
                        </Fragment>
                    ))}
                </p>
            ) : null}
        </>
    );
}
