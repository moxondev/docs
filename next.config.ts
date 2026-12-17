import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

/**
 * Wraps the Next configuration with the next-intl plugin, which loads src/i18n/request.ts.
 *
 * @param nextConfig - Configuration to extend, whose own webpack hook, env and Turbopack
 *   aliases are kept
 * @returns A new configuration with the next-intl aliases and env added, the input left untouched
 */
const withNextIntl = createNextIntlPlugin();

/**
 * Next configuration of the static export: every route is a folder with an index.html. The slash
 * redirect is skipped because next/link would otherwise drop the slash of a release path such as
 * /v6/changelog/6.4.0/ (its last segment holds a dot), and GitHub Pages answers that URL by a 301.
 */
const nextConfig: NextConfig = {
    output: process.env.NODE_ENV === "production" ? "export" : undefined,
    trailingSlash: true,
    skipTrailingSlashRedirect: true,
    images: { unoptimized: true },
    experimental: { globalNotFound: true },
    turbopack: { root: process.cwd() },
    agentRules: false,
};

export default withNextIntl(nextConfig);
