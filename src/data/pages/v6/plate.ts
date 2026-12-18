import type { Page } from "@/types/content";

export const page: Page = {
    version: "v6",
    id: "plate",
    kind: "endpoint",
    title: { en: "Licence Plate Generation", fr: "Génération de plaques d'immatriculation" },
    lead: {
        en: "The `/plate` endpoint generates licence plates for France, Germany, Spain, Italy or the UK: fake ones that no vehicle can carry, or probable ones that may exist.",
        fr: "L'endpoint `/plate` génère des plaques pour la France, l'Allemagne, l'Espagne, l'Italie ou le Royaume-Uni : fictives, qu'aucun véhicule ne porte, ou probables.",
    },
    updated: "2026-12-18",
    operations: [
        {
            id: "default",
            method: "get",
            path: "/plate",
            try: true,
            params: [
                {
                    name: "country",
                    type: "enum",
                    in: "query",
                    required: false,
                    options: ["fr", "de", "es", "it", "uk"],
                },
                {
                    name: "mode",
                    type: "enum",
                    in: "query",
                    required: false,
                    options: ["fake", "probable"],
                },
                {
                    name: "count",
                    type: "number",
                    in: "query",
                    required: false,
                    placeholder: "1-10",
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
                            name: "country",
                            required: false,
                            default: { en: "Drawn at random", fr: "Tiré au hasard" },
                            description: {
                                en: "Country code: `fr`, `de`, `es`, `it` or `uk`, in any case. `gb` is accepted as `uk` and answered as `UK`. If omitted or empty, one country is drawn at random for the whole batch. The literal `random` is refused",
                                fr: "Code pays : `fr`, `de`, `es`, `it` ou `uk`, en majuscules ou en minuscules. `gb` est accepté comme `uk` et la réponse indique `UK`. Si le paramètre est omis ou vide, un pays est tiré au hasard pour tout le lot. La valeur littérale `random` est refusée",
                            },
                        },
                        {
                            name: "mode",
                            required: false,
                            default: "`fake`",
                            description: {
                                en: "Exactly `fake` or `probable`, see [modes](#modes). An empty value is refused",
                                fr: "Exactement `fake` ou `probable`, voir les [modes](#modes). Une valeur vide est refusée",
                            },
                        },
                        {
                            name: "count",
                            required: false,
                            default: "`1`",
                            description: {
                                en: "Number of plates to generate, an integer from `1` to `10`. The plates are drawn one by one, in the same country and the same mode",
                                fr: "Nombre de plaques à générer, un entier de `1` à `10`. Les plaques sont tirées une à une, dans le même pays et le même mode",
                            },
                        },
                    ],
                },
                {
                    type: "p",
                    text: {
                        en: "The plates are random: each call returns other values, and a batch is not checked for duplicates.",
                        fr: "Les plaques sont aléatoires : chaque appel retourne d'autres valeurs, et un lot n'est pas vérifié pour écarter les doublons.",
                    },
                },
            ],
        },
        {
            id: "modes",
            level: 2,
            title: { en: "Modes", fr: "Modes" },
            blocks: [
                {
                    type: "p",
                    text: {
                        en: "The `mode` parameter chooses between two kinds of plates. Neither kind is checked against a register of vehicles.",
                        fr: "Le paramètre `mode` choisit entre deux sortes de plaques. Aucune n'est vérifiée auprès d'un registre de véhicules.",
                    },
                },
                {
                    type: "callout",
                    kind: "info",
                    title: { en: "What each mode guarantees", fr: "Ce que garantit chaque mode" },
                    body: {
                        en: [
                            {
                                type: "p",
                                text: "`fake`, the default, keeps the format of the country but breaks one rule that the registration authority never relaxes, so no vehicle can carry the plate. The `rule` field says which rule is broken.",
                            },
                            {
                                type: "p",
                                text: "`probable` follows every rule of the country and stays within the series believed to have been issued so far, so the plate may match a real vehicle. It proves neither that a plate exists nor that it does not.",
                            },
                        ],
                        fr: [
                            {
                                type: "p",
                                text: "`fake`, le mode par défaut, garde le format du pays mais enfreint une règle que l'autorité d'immatriculation ne relâche jamais : aucun véhicule ne peut porter la plaque. Le champ `rule` indique quelle règle est enfreinte.",
                            },
                            {
                                type: "p",
                                text: "`probable` respecte toutes les règles du pays et reste dans les séries que l'on croit délivrées à ce jour : la plaque peut donc correspondre à un véhicule réel. Elle ne prouve ni qu'une plaque existe, ni qu'elle n'existe pas.",
                            },
                        ],
                    },
                },
                {
                    type: "p",
                    text: {
                        en: "The guarantee of `fake` has one limit: for Italy it holds for the sequential series only, and the personalised plates planned from 2028 may break the rule.",
                        fr: "La garantie de `fake` a une limite : pour l'Italie, elle vaut pour les séries séquentielles seulement, et les plaques personnalisées prévues à partir de 2028 pourront enfreindre la règle.",
                    },
                },
                {
                    type: "p",
                    text: {
                        en: "The upper limit of the `probable` plates is an estimate, not a register. For Germany it comes from a heuristic. For France and Spain it is a frontier estimated from a dated observation, which moves with the date. For Italy it is raised by hand.",
                        fr: "La limite haute des plaques `probable` est une estimation, pas un registre. Pour l'Allemagne, elle vient d'une heuristique. Pour la France et l'Espagne, c'est une frontière estimée à partir d'une observation datée, qui avance avec la date. Pour l'Italie, elle est relevée à la main.",
                    },
                },
                {
                    type: "callout",
                    kind: "warning",
                    title: {
                        en: "Do not use a probable plate as a real one",
                        fr: "Ne pas utiliser une plaque probable comme une vraie",
                    },
                    body: {
                        en: [
                            {
                                type: "p",
                                text: "A `probable` plate may match a real vehicle: never use it to make a plate or to identify anyone.",
                            },
                        ],
                        fr: [
                            {
                                type: "p",
                                text: "Une plaque `probable` peut correspondre à un véhicule réel : ne l'utilisez jamais pour fabriquer une plaque ni pour identifier quelqu'un.",
                            },
                        ],
                    },
                },
            ],
        },
        {
            id: "countries",
            level: 2,
            title: { en: "Countries", fr: "Pays" },
            blocks: [
                {
                    type: "p",
                    text: {
                        en: "Each country has one format and one rule, the same for every plate of that country. The rule is the exact sentence of the `rule` field, an English string in both languages.",
                        fr: "Chaque pays a un format et une règle, les mêmes pour toutes ses plaques. La règle est la phrase exacte du champ `rule`, une chaîne en anglais dans les deux langues.",
                    },
                },
                {
                    type: "table",
                    head: {
                        en: [
                            "Code",
                            "Country",
                            "Format",
                            "Letters kept out",
                            "Rule broken in fake mode",
                        ],
                        fr: [
                            "Code",
                            "Pays",
                            "Format",
                            "Lettres écartées",
                            "Règle enfreinte en mode fake",
                        ],
                    },
                    rows: [
                        [
                            "`fr`",
                            { en: "France", fr: "France" },
                            "`AA-123-AA`",
                            "`I`, `O`, `U`",
                            "`I, O and U are never used in French plates`",
                        ],
                        [
                            "`de`",
                            { en: "Germany", fr: "Allemagne" },
                            "`B-AB 1234`",
                            { en: "None", fr: "Aucune" },
                            "`German plates never exceed 8 characters`",
                        ],
                        [
                            "`es`",
                            { en: "Spain", fr: "Espagne" },
                            "`1234 BCD`",
                            { en: "The vowels and `Q`", fr: "Les voyelles et `Q`" },
                            "`Spanish plates never use vowels`",
                        ],
                        [
                            "`it`",
                            { en: "Italy", fr: "Italie" },
                            "`AA 123 BB`",
                            "`I`, `O`, `Q`, `U`",
                            "`I, O, Q and U are never used in Italian plates`",
                        ],
                        [
                            "`uk`",
                            { en: "United Kingdom", fr: "Royaume-Uni" },
                            "`AB12 CDE`",
                            {
                                en: "`I` and `Q`; in the memory tag also `Z`, and `J`, `T`, `U`, `X` as first letter",
                                fr: "`I` et `Q` ; dans le *memory tag* aussi `Z`, et `J`, `T`, `U`, `X` en première lettre",
                            },
                            "`Z is never used in a UK memory tag`",
                        ],
                    ],
                    kind: "matrix",
                },
                {
                    type: "label",
                    text: {
                        en: "How a probable plate is built",
                        fr: "Construction d'une plaque probable",
                    },
                },
                {
                    type: "table",
                    head: {
                        en: ["Country", "Probable plate"],
                        fr: ["Pays", "Plaque probable"],
                    },
                    rows: [
                        [
                            { en: "France", fr: "France" },
                            {
                                en: "Two letters, from `AA` up to a limit that moves with the date, then a number from `001` to `999`, then two letters, never `SS`. The letters come from the alphabet without `I`, `O` and `U`.",
                                fr: "Deux lettres, de `AA` jusqu'à une limite qui avance avec la date, puis un nombre de `001` à `999`, puis deux lettres, jamais `SS`. Les lettres viennent de l'alphabet privé de `I`, `O` et `U`.",
                            },
                        ],
                        [
                            { en: "Germany", fr: "Allemagne" },
                            {
                                en: "A district code of one, two or three letters taken from a list of districts, one or two letters, then a number of one to four digits without a leading zero, with at most 8 characters in all, separators excluded. A few letter pairs and numbers are never drawn. This is a heuristic, not a guarantee.",
                                fr: "Un code de district d'une, deux ou trois lettres pris dans une liste de districts, une ou deux lettres, puis un nombre de un à quatre chiffres sans zéro initial, pour 8 caractères au plus, séparateurs exclus. Quelques paires de lettres et quelques nombres ne sont jamais tirés. C'est une heuristique, pas une garantie.",
                            },
                        ],
                        [
                            { en: "Spain", fr: "Espagne" },
                            {
                                en: "A number from `0000` to `9999`, then three consonants (no vowel and no `Q`), in the series from `DBB` up to a limit that moves with the date.",
                                fr: "Un nombre de `0000` à `9999`, puis trois consonnes (ni voyelle ni `Q`), dans les séries de `DBB` jusqu'à une limite qui avance avec la date.",
                            },
                        ],
                        [
                            { en: "Italy", fr: "Italie" },
                            {
                                en: "Two letters from `DA` up to a limit raised by hand, the pair `EE` being skipped, then a number from `000` to `999`, then two letters. The letters come from the alphabet without `I`, `O`, `Q` and `U`.",
                                fr: "Deux lettres de `DA` jusqu'à une limite relevée à la main, la paire `EE` étant sautée, puis un nombre de `000` à `999`, puis deux lettres. Les lettres viennent de l'alphabet privé de `I`, `O`, `Q` et `U`.",
                            },
                        ],
                        [
                            { en: "United Kingdom", fr: "Royaume-Uni" },
                            {
                                en: "A two-letter memory tag, a two-digit age identifier, then three letters. The age identifier follows the date by half-years: it is `26` for the half-year that starts in March 2026 and `76` for the one that starts in September 2026. The plate is dated within the last 15 years, never in a half-year that has not begun. A few tags that the DVLA never issues are left out.",
                                fr: "Un *memory tag* de deux lettres, un identifiant d'âge de deux chiffres, puis trois lettres. L'identifiant d'âge suit la date par demi-années : il vaut `26` pour la demi-année qui commence en mars 2026 et `76` pour celle qui commence en septembre 2026. La plaque est datée dans les 15 dernières années, jamais dans une demi-année qui n'a pas commencé. Quelques tags que la DVLA n'attribue jamais sont écartés.",
                            },
                        ],
                    ],
                    kind: "matrix",
                },
            ],
        },
        {
            id: "response-fields",
            level: 2,
            title: { en: "Response Fields", fr: "Champs de réponse" },
            blocks: [
                {
                    type: "fields",
                    rows: [
                        {
                            name: "plates",
                            type: "`object[]`",
                            description: {
                                en: "List of generated plates, as many as `count`",
                                fr: "Liste des plaques générées, autant que `count`",
                            },
                        },
                        {
                            name: "plates[].plate",
                            type: "`string`",
                            description: {
                                en: "The plate as written on a vehicle, with its separators (`FV-083-IH`)",
                                fr: "La plaque telle qu'elle est écrite sur un véhicule, avec ses séparateurs (`FV-083-IH`)",
                            },
                        },
                        {
                            name: "plates[].compact",
                            type: "`string`",
                            description: {
                                en: "The same plate without spaces or hyphens (`FV083IH`)",
                                fr: "La même plaque sans espaces ni tirets (`FV083IH`)",
                            },
                        },
                        {
                            name: "plates[].country",
                            type: "`string`",
                            description: {
                                en: "Name of the country, in English: `France`, `Germany`, `Spain`, `Italy` or `United Kingdom`",
                                fr: "Nom du pays, en anglais : `France`, `Germany`, `Spain`, `Italy` ou `United Kingdom`",
                            },
                        },
                        {
                            name: "plates[].countryCode",
                            type: "`string`",
                            description: {
                                en: "Country code in upper case: `FR`, `DE`, `ES`, `IT` or `UK`. It is `UK`, never `GB`, also when `gb` was sent",
                                fr: "Code pays en majuscules : `FR`, `DE`, `ES`, `IT` ou `UK`. C'est `UK`, jamais `GB`, y compris quand `gb` a été envoyé",
                            },
                        },
                        {
                            name: "plates[].mode",
                            type: "`string`",
                            description: {
                                en: "The mode used: `fake` or `probable`",
                                fr: "Le mode utilisé : `fake` ou `probable`",
                            },
                        },
                        {
                            name: "plates[].format",
                            type: "`string`",
                            description: {
                                en: "The template of the country (`AA-123-AA`), the same in both modes. It is not the value of the plate",
                                fr: "Le gabarit du pays (`AA-123-AA`), le même dans les deux modes. Ce n'est pas la valeur de la plaque",
                            },
                        },
                        {
                            name: "plates[].rule",
                            type: "`string|null`",
                            description: {
                                en: "In `fake` mode, the sentence that names the rule the plate breaks, the same for every plate of the country. `null` in `probable` mode",
                                fr: "En mode `fake`, la phrase qui nomme la règle que la plaque enfreint, la même pour toutes les plaques du pays. `null` en mode `probable`",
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
            blocks: [
                {
                    type: "examples",
                    op: "default",
                    query: { country: "fr", mode: "fake", count: "2" },
                },
                {
                    type: "p",
                    text: {
                        en: "The plates are random: each call gives other values. The three answers below are real examples. The request above returns two French `fake` plates, each with one letter that French plates never use, `I` in the first and `O` in the second:",
                        fr: "Les plaques sont aléatoires : chaque appel donne d'autres valeurs. Les trois réponses ci-dessous sont de vrais exemples. La requête ci-dessus retourne deux plaques françaises `fake`, chacune avec une lettre que les plaques françaises n'utilisent jamais, `I` dans la première et `O` dans la seconde :",
                    },
                },
                {
                    type: "code",
                    lang: "json",
                    role: "response",
                    text: '{\n    "plates": [\n        {\n            "plate": "FV-083-IH",\n            "compact": "FV083IH",\n            "country": "France",\n            "countryCode": "FR",\n            "mode": "fake",\n            "format": "AA-123-AA",\n            "rule": "I, O and U are never used in French plates"\n        },\n        {\n            "plate": "AO-178-KT",\n            "compact": "AO178KT",\n            "country": "France",\n            "countryCode": "FR",\n            "mode": "fake",\n            "format": "AA-123-AA",\n            "rule": "I, O and U are never used in French plates"\n        }\n    ]\n}',
                },
                {
                    type: "p",
                    text: {
                        en: "With `country=de&mode=probable`, one plate by default, and `rule` is `null`:",
                        fr: "Avec `country=de&mode=probable`, une plaque par défaut, et `rule` vaut `null` :",
                    },
                },
                {
                    type: "code",
                    lang: "json",
                    role: "response",
                    text: '{\n    "plates": [\n        {\n            "plate": "BO-EW 3506",\n            "compact": "BOEW3506",\n            "country": "Germany",\n            "countryCode": "DE",\n            "mode": "probable",\n            "format": "B-AB 1234",\n            "rule": null\n        }\n    ]\n}',
                },
                {
                    type: "p",
                    text: {
                        en: "With `country=uk` alone, the defaults apply: `fake` mode and one plate. This one carries a `Z` in its memory tag:",
                        fr: "Avec `country=uk` seul, les valeurs par défaut s'appliquent : mode `fake` et une plaque. Celle-ci porte un `Z` dans son *memory tag* :",
                    },
                },
                {
                    type: "code",
                    lang: "json",
                    role: "response",
                    text: '{\n    "plates": [\n        {\n            "plate": "CZ64 LDH",\n            "compact": "CZ64LDH",\n            "country": "United Kingdom",\n            "countryCode": "UK",\n            "mode": "fake",\n            "format": "AB12 CDE",\n            "rule": "Z is never used in a UK memory tag"\n        }\n    ]\n}',
                },
                { type: "try", op: "default" },
            ],
        },
        {
            id: "error-handling",
            level: 2,
            title: { en: "Error Handling", fr: "Gestion des erreurs" },
            blocks: [
                {
                    type: "p",
                    text: {
                        en: "Every error is a `400` and carries the code `invalid_parameter`, see the [error codes](ref:index#error-codes). Only one error is reported per request. When several parameters are wrong, `mode` is checked first, then `count`, then `country`, except a `country` sent twice, which is reported first.",
                        fr: "Chaque erreur est une `400` et porte le code `invalid_parameter`, voir les [codes d'erreur](ref:index#error-codes). Une seule erreur est signalée par requête. Quand plusieurs paramètres sont faux, `mode` est vérifié en premier, puis `count`, puis `country`, sauf un `country` envoyé deux fois, qui est signalé en premier.",
                    },
                },
                {
                    type: "errors",
                    rows: [
                        {
                            message: 'Unknown country code "xx". Supported: de, es, fr, it, uk',
                            description: {
                                en: "`country` is not a supported code, `random` included. The message repeats the value received, in lower case",
                                fr: "`country` n'est pas un code supporté, `random` compris. Le message reprend la valeur reçue, en minuscules",
                            },
                            status: 400,
                        },
                        {
                            message: 'Mode must be "fake" or "probable"',
                            description: {
                                en: "`mode` is neither `fake` nor `probable`, an empty value or a `mode` sent twice included",
                                fr: "`mode` n'est ni `fake` ni `probable`, une valeur vide ou un `mode` envoyé deux fois compris",
                            },
                            status: 400,
                        },
                        {
                            message: "Count must be an integer between 1 and 10",
                            description: {
                                en: "`count` is not an integer from `1` to `10`: `0`, a negative number, a decimal such as `1.5`, text, an empty value or a `count` sent twice",
                                fr: "`count` n'est pas un entier de `1` à `10` : `0`, un nombre négatif, un décimal comme `1.5`, du texte, une valeur vide ou un `count` envoyé deux fois",
                            },
                            status: 400,
                        },
                        {
                            message: "Please provide a valid country (&country={code})",
                            description: {
                                en: "`country` is sent twice or more",
                                fr: "`country` est envoyé deux fois ou plus",
                            },
                            status: 400,
                        },
                    ],
                },
                {
                    type: "p",
                    text: {
                        en: "`/plate` exists in v6 only. In v4 and v5 the API answers a `404` with the message `Endpoint not available in v4.` or `Endpoint not available in v5.`, and no `code`.",
                        fr: "`/plate` n'existe qu'en v6. En v4 et en v5, l'API répond une `404` avec le message `Endpoint not available in v4.` ou `Endpoint not available in v5.`, et sans `code`.",
                    },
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
                            to: "address",
                            description: {
                                en: "Fake postal addresses for five countries",
                                fr: "Adresses postales fictives pour cinq pays",
                            },
                        },
                        {
                            label: "",
                            to: "personal",
                            description: {
                                en: "A fake identity with a `vehicle` field",
                                fr: "Une identité fictive avec un champ `vehicle`",
                            },
                        },
                    ],
                },
            ],
        },
    ],
};
