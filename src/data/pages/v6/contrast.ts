import type { Page } from "@/types/content";

export const page: Page = {
    version: "v6",
    id: "contrast",
    kind: "endpoint",
    title: { en: "Contrast", fr: "Contraste" },
    lead: {
        en: "The `/contrast` endpoint computes the WCAG contrast ratio of two colors and tells which levels it reaches: AA and AAA for text, and 3:1 for interface parts.",
        fr: "L'endpoint `/contrast` calcule le ratio de contraste WCAG de deux couleurs et indique les niveaux atteints : AA et AAA pour le texte, 3:1 pour l'interface.",
    },
    updated: "2026-12-17",
    operations: [
        {
            id: "default",
            method: "get",
            path: "/contrast",
            try: true,
            params: [
                {
                    name: "fg",
                    type: "string",
                    in: "query",
                    required: true,
                    placeholder: "#767676",
                },
                {
                    name: "bg",
                    type: "string",
                    in: "query",
                    required: true,
                    placeholder: "#ffffff",
                },
            ],
        },
    ],
    sections: [
        { id: "", blocks: [{ type: "endpoint", op: "default" }] },
        {
            id: "parameters",
            level: 2,
            title: { en: "Parameters", fr: "Paramètres" },
            blocks: [
                {
                    type: "params",
                    rows: [
                        {
                            name: "fg",
                            required: true,
                            description: {
                                en: "Foreground color, `6` hex digits with or without `#`, in any case (`#767676`, `767676`). In a URL, write the `#` as `%23`",
                                fr: "Couleur de premier plan, `6` chiffres hexadécimaux avec ou sans `#`, en majuscules ou en minuscules (`#767676`, `767676`). Dans une URL, écrivez le `#` sous la forme `%23`",
                            },
                        },
                        {
                            name: "bg",
                            required: true,
                            description: {
                                en: "Background color, in the same format as `fg`",
                                fr: "Couleur d'arrière-plan, au même format que `fg`",
                            },
                        },
                    ],
                },
                {
                    type: "p",
                    text: {
                        en: "The 3-digit form (`#fff`) is refused, as in [/color](ref:color). The answer always gives both colors as lowercase `#rrggbb`, whatever the form that was sent. The order of the colors does not change the ratio: the lighter one is always divided by the darker one.",
                        fr: "La forme à 3 chiffres (`#fff`) est refusée, comme dans [/color](ref:color). La réponse donne toujours les deux couleurs en `#rrggbb` minuscule, quelle que soit la forme envoyée. L'ordre des couleurs ne change pas le ratio : la plus claire est toujours divisée par la plus sombre.",
                    },
                },
            ],
        },
        {
            id: "levels",
            level: 2,
            title: { en: "Levels", fr: "Niveaux" },
            blocks: [
                {
                    type: "p",
                    text: {
                        en: "Each level is a minimum ratio, and the answer tells for each one whether the pair reaches it:",
                        fr: "Chaque niveau est un ratio minimal, et la réponse indique pour chacun si la paire l'atteint :",
                    },
                },
                {
                    type: "table",
                    head: {
                        en: ["Field", "Level", "Minimum ratio"],
                        fr: ["Champ", "Niveau", "Ratio minimal"],
                    },
                    rows: [
                        ["`aa.normal`", { en: "AA, normal text", fr: "AA, texte normal" }, "`4.5`"],
                        ["`aa.large`", { en: "AA, large text", fr: "AA, grand texte" }, "`3`"],
                        [
                            "`aaa.normal`",
                            { en: "AAA, normal text", fr: "AAA, texte normal" },
                            "`7`",
                        ],
                        ["`aaa.large`", { en: "AAA, large text", fr: "AAA, grand texte" }, "`4.5`"],
                        [
                            "`ui`",
                            {
                                en: "Non-text interface components",
                                fr: "Composants d'interface non textuels",
                            },
                            "`3`",
                        ],
                    ],
                    kind: "definition",
                },
                {
                    type: "callout",
                    kind: "info",
                    title: {
                        en: "Truncated, never rounded",
                        fr: "Tronqué, jamais arrondi",
                    },
                    body: {
                        en: [
                            {
                                type: "p",
                                text: "`ratio` keeps two decimals by truncation, and the levels are tested on the exact ratio, not on the printed one. `#00848a` on white has an exact ratio of `4.4992`: it prints `4.49` and fails `aa.normal`, where rounding would have printed `4.5`.",
                            },
                            {
                                type: "p",
                                text: "The printed ratio is therefore never higher than the real one, and a ratio shown as `4.49` never passes AA for normal text.",
                            },
                        ],
                        fr: [
                            {
                                type: "p",
                                text: "`ratio` garde deux décimales par troncature, et les niveaux sont testés sur le ratio exact, pas sur celui qui est affiché. `#00848a` sur blanc a un ratio exact de `4.4992` : il affiche `4.49` et échoue à `aa.normal`, là où un arrondi aurait affiché `4.5`.",
                            },
                            {
                                type: "p",
                                text: "Le ratio affiché n'est donc jamais supérieur au ratio réel, et un ratio affiché `4.49` n'atteint jamais le niveau AA pour le texte normal.",
                            },
                        ],
                    },
                },
            ],
        },
        {
            id: "response-fields",
            level: 2,
            title: { en: "Response Fields", fr: "Champs de réponse" },
            aliases: ["champs-de-reponse"],
            blocks: [
                {
                    type: "fields",
                    rows: [
                        {
                            name: "fg",
                            type: "`string`",
                            description: {
                                en: "Foreground color, as lowercase `#rrggbb`",
                                fr: "Couleur de premier plan, en `#rrggbb` minuscule",
                            },
                        },
                        {
                            name: "bg",
                            type: "`string`",
                            description: {
                                en: "Background color, as lowercase `#rrggbb`",
                                fr: "Couleur d'arrière-plan, en `#rrggbb` minuscule",
                            },
                        },
                        {
                            name: "ratio",
                            type: "`number`",
                            description: {
                                en: "WCAG 2.x contrast ratio, from `1` to `21`, truncated to two decimals (`21` and `1` carry none)",
                                fr: "Ratio de contraste WCAG 2.x, de `1` à `21`, tronqué à deux décimales (`21` et `1` n'en portent pas)",
                            },
                        },
                        {
                            name: "aa.normal",
                            type: "`boolean`",
                            description: {
                                en: "`true` when the ratio is at least `4.5`",
                                fr: "`true` quand le ratio est d'au moins `4.5`",
                            },
                        },
                        {
                            name: "aa.large",
                            type: "`boolean`",
                            description: {
                                en: "`true` when the ratio is at least `3`",
                                fr: "`true` quand le ratio est d'au moins `3`",
                            },
                        },
                        {
                            name: "aaa.normal",
                            type: "`boolean`",
                            description: {
                                en: "`true` when the ratio is at least `7`",
                                fr: "`true` quand le ratio est d'au moins `7`",
                            },
                        },
                        {
                            name: "aaa.large",
                            type: "`boolean`",
                            description: {
                                en: "`true` when the ratio is at least `4.5`",
                                fr: "`true` quand le ratio est d'au moins `4.5`",
                            },
                        },
                        {
                            name: "ui",
                            type: "`boolean`",
                            description: {
                                en: "`true` when the ratio is at least `3`, the level for non-text interface components",
                                fr: "`true` quand le ratio est d'au moins `3`, le niveau des composants d'interface non textuels",
                            },
                        },
                    ],
                },
            ],
        },
        {
            id: "code-examples",
            level: 2,
            title: { en: "Code Examples", fr: "Exemples de code" },
            aliases: ["exemples-de-code"],
            blocks: [
                { type: "examples", op: "default", query: { fg: "#767676", bg: "#ffffff" } },
                {
                    type: "p",
                    text: {
                        en: "`#767676` is the lightest gray that passes AA for normal text on white:",
                        fr: "`#767676` est le gris le plus clair qui atteint le niveau AA pour le texte normal sur blanc :",
                    },
                },
                {
                    type: "code",
                    lang: "json",
                    role: "response",
                    text: '{\n    "fg": "#767676",\n    "bg": "#ffffff",\n    "ratio": 4.54,\n    "aa": {\n        "normal": true,\n        "large": true\n    },\n    "aaa": {\n        "normal": false,\n        "large": true\n    },\n    "ui": true\n}',
                },
                {
                    type: "p",
                    text: {
                        en: "`#777777`, one step lighter, prints `4.47`: it fails AA for normal text and still passes it for large text:",
                        fr: "`#777777`, un cran plus clair, affiche `4.47` : il échoue au niveau AA pour le texte normal et l'atteint encore pour le grand texte :",
                    },
                },
                {
                    type: "code",
                    lang: "json",
                    role: "response",
                    text: '{\n    "fg": "#777777",\n    "bg": "#ffffff",\n    "ratio": 4.47,\n    "aa": {\n        "normal": false,\n        "large": true\n    },\n    "aaa": {\n        "normal": false,\n        "large": false\n    },\n    "ui": true\n}',
                },
                { type: "try", op: "default" },
            ],
        },
        {
            id: "error-handling",
            level: 2,
            title: { en: "Error Handling", fr: "Gestion des erreurs" },
            aliases: ["gestion-des-erreurs"],
            blocks: [
                {
                    type: "p",
                    text: {
                        en: "If a color is missing or invalid, the API returns a `400`. `fg` is checked first, so a request with no parameter reports the foreground. The body carries a `code`: `missing_parameter` for the first two messages and `invalid_parameter` for the third, see the [error codes](ref:index#error-codes).",
                        fr: "Si une couleur est manquante ou invalide, l'API retourne une `400`. `fg` est vérifié en premier : une requête sans paramètre signale donc le premier plan. Le corps porte un `code` : `missing_parameter` pour les deux premiers messages et `invalid_parameter` pour le troisième, voir les [codes d'erreur](ref:index#error-codes).",
                    },
                },
                {
                    type: "errors",
                    rows: [
                        {
                            message: "Please provide a foreground color (?fg=#767676)",
                            description: {
                                en: "The `fg` parameter is absent or empty",
                                fr: "Le paramètre `fg` est absent ou vide",
                            },
                            status: 400,
                        },
                        {
                            message: "Please provide a background color (&bg=#ffffff)",
                            description: {
                                en: "The `bg` parameter is absent or empty",
                                fr: "Le paramètre `bg` est absent ou vide",
                            },
                            status: 400,
                        },
                        {
                            message: "Invalid HEX color (use #RRGGBB)",
                            description: {
                                en: "`fg` or `bg` is not `6` hex digits, a 3-digit color included",
                                fr: "`fg` ou `bg` n'est pas formé de `6` chiffres hexadécimaux, une couleur à 3 chiffres comprise",
                            },
                            status: 400,
                        },
                    ],
                },
            ],
        },
        {
            id: "related-endpoints",
            level: 2,
            title: { en: "Related Endpoints", fr: "Endpoints associés" },
            blocks: [
                {
                    type: "related",
                    items: [
                        {
                            label: "",
                            to: "color",
                            description: {
                                en: "A color converted to HEX, RGB, HSL and more formats",
                                fr: "Une couleur convertie en HEX, RGB, HSL et d'autres formats",
                            },
                        },
                        {
                            label: "",
                            to: "palette",
                            description: {
                                en: "Harmonious palettes from a base color",
                                fr: "Palettes harmonieuses à partir d'une couleur de base",
                            },
                        },
                    ],
                },
            ],
        },
    ],
};
