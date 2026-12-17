import type { Page } from "@/types/content";

export const page: Page = {
    version: "v6",
    id: "index",
    kind: "index",
    title: { en: "Getting Started", fr: "Commencer" },
    lead: {
        en: "Welcome to the **moxon API v6** documentation. This API provides a comprehensive collection of utility endpoints for developers.",
        fr: "Bienvenue dans la documentation de l'**API moxon v6**. Cette API fournit une collection complète d'endpoints utilitaires pour les développeurs.",
    },
    banner: true,
    updated: "2026-12-17",
    operations: [{ id: "default", method: "get", path: "/infos", try: true, params: [] }],
    sections: [
        { id: "", blocks: [] },
        {
            id: "base-url",
            level: 2,
            title: { en: "Base URL", fr: "URL de base" },
            aliases: ["url-de-base"],
            blocks: [
                {
                    type: "p",
                    text: {
                        en: "All API requests should be made to:",
                        fr: "Toutes les requêtes API doivent être effectuées vers :",
                    },
                },
                { type: "code", text: "https://api.moxon.dev/v6" },
            ],
        },
        {
            id: "quick-example",
            level: 2,
            title: { en: "Quick Example", fr: "Exemple rapide" },
            aliases: ["exemple-rapide"],
            blocks: [{ type: "try", op: "default", autoSend: true }],
        },
        {
            id: "using-the-npm-package",
            level: 2,
            title: { en: "Using the npm package", fr: "Utiliser le paquet npm" },
            aliases: ["utiliser-le-paquet-npm"],
            blocks: [
                {
                    type: "p",
                    text: {
                        en: "The HTTP API available at `https://api.moxon.dev` needs no package: a plain request is enough. The **`@moxon/api`** npm package is useful to call the same utilities straight from Node.js, without going through the network.",
                        fr: "L'API HTTP disponible sur `https://api.moxon.dev` n'a besoin d'aucun paquet : une simple requête suffit. Le paquet npm **`@moxon/api`** est utile pour appeler les mêmes utilitaires directement depuis Node.js, sans passer par le réseau.",
                    },
                },
                { type: "code", lang: "bash", text: "npm install @moxon/api" },
                {
                    type: "p",
                    text: {
                        en: "The package requires **Node.js 22.12 or newer**. It ships as ESM, but remains usable from CommonJS: Node has been able to `require()` an ESM module since 22.12, which is why that is the floor.",
                        fr: "Le paquet demande **Node.js 22.12 ou plus récent**. Il est distribué en ESM, mais reste utilisable depuis CommonJS : Node sait charger un module ESM avec `require()` depuis la 22.12, d'où cette version minimale.",
                    },
                },
                {
                    type: "code",
                    lang: "js",
                    text: "import { evaluate } from '@moxon/api'; // ESM\nconst { evaluate } = require('@moxon/api'); // CommonJS",
                },
            ],
        },
        {
            id: "available-imports",
            level: 3,
            title: { en: "Available imports", fr: "Imports disponibles" },
            aliases: ["imports-disponibles"],
            blocks: [
                {
                    type: "p",
                    text: {
                        en: "The root import always resolves to the latest version. Use a subpath (`/v4` to `/v6`) to pin a specific one.",
                        fr: "L'import racine pointe toujours vers la dernière version. Utilisez un sous-chemin (`/v4` à `/v6`) pour figer une version précise.",
                    },
                },
                {
                    type: "table",
                    head: { en: ["Import", "Contents"], fr: ["Import", "Contenu"] },
                    rows: [
                        [
                            "`@moxon/api`",
                            {
                                en: "Latest version, equivalent to `@moxon/api/v6`",
                                fr: "Dernière version, équivalent à `@moxon/api/v6`",
                            },
                        ],
                        ["`@moxon/api/v4`", { en: "The v4 functions", fr: "Fonctions de la v4" }],
                        ["`@moxon/api/v5`", { en: "The v5 functions", fr: "Fonctions de la v5" }],
                        ["`@moxon/api/v6`", { en: "The v6 functions", fr: "Fonctions de la v6" }],
                        [
                            "`@moxon/api/server`",
                            {
                                en: "The API's HTTP server, with all its versions, started on import",
                                fr: "Le serveur HTTP de l'API, avec toutes ses versions, démarré à l'import",
                            },
                        ],
                        [
                            "`@moxon/api/manifest`",
                            {
                                en: "Description of the endpoints as data (**experimental**)",
                                fr: "Description des endpoints sous forme de données (**expérimental**)",
                            },
                        ],
                    ],
                    kind: "definition",
                },
                {
                    type: "p",
                    text: {
                        en: "The server loads its plugins asynchronously: from CommonJS, it must be imported rather than required.",
                        fr: "Le serveur charge ses plugins de façon asynchrone : depuis CommonJS, il faut l'importer plutôt que le `require()`.",
                    },
                },
                {
                    type: "code",
                    lang: "js",
                    text: {
                        en: "await import('@moxon/api/server'); // from CommonJS",
                        fr: "await import('@moxon/api/server'); // depuis CommonJS",
                    },
                },
            ],
        },
        {
            id: "usage-example",
            level: 3,
            title: { en: "Usage example", fr: "Exemple d'utilisation" },
            aliases: ["exemple-d-utilisation"],
            blocks: [
                {
                    type: "code",
                    lang: "js",
                    text: {
                        en: "// Latest version, equivalent to '@moxon/api/v6'\nimport { color, evaluate, username } from '@moxon/api';\n\n// Or a specific version\nimport { color as colorV4 } from '@moxon/api/v4';\n\n// Evaluate a math expression\nconst expr = evaluate('sin(pi / 2) + sqrt(4)', 5);\nconsole.log(expr.result); // 3\nconsole.log(expr.expression); // 'sin(pi / 2) + sqrt(4)'\n\n// Generate a random color, converted to every common notation\nconst c = color();\nconsole.log(c.hex, c.rgb, c.hsl, c.hsv, c.hwb, c.cmyk);\n\n// Generate a random username\nconst user = username();\nconsole.log(user.username);",
                        fr: "// Dernière version, équivalent à '@moxon/api/v6'\nimport { color, evaluate, username } from '@moxon/api';\n\n// Ou une version précise\nimport { color as colorV4 } from '@moxon/api/v4';\n\n// Évaluer une expression mathématique\nconst expr = evaluate('sin(pi / 2) + sqrt(4)', 5);\nconsole.log(expr.result); // 3\nconsole.log(expr.expression); // 'sin(pi / 2) + sqrt(4)'\n\n// Générer une couleur aléatoire, convertie dans toutes les notations courantes\nconst c = color();\nconsole.log(c.hex, c.rgb, c.hsl, c.hsv, c.hwb, c.cmyk);\n\n// Générer un nom d'utilisateur aléatoire\nconst user = username();\nconsole.log(user.username);",
                    },
                },
                {
                    type: "callout",
                    kind: "tip",
                    title: { en: "Tip", fr: "Astuce" },
                    body: {
                        en: [
                            {
                                type: "p",
                                text: "To describe the endpoints as data (method, path, parameters, example), see the [Manifest](ref:manifest), an experimental export of the package. If your project still uses the former package name, the [migration guide](ref:changelog#migrating-from-20syldev-api) explains the rename.",
                            },
                        ],
                        fr: [
                            {
                                type: "p",
                                text: "Pour décrire les endpoints sous forme de données (méthode, chemin, paramètres, exemple), découvrez le [Manifest](ref:manifest), un export expérimental du paquet. Si votre projet utilise encore l'ancien nom du paquet, le [guide de migration](ref:changelog#migrating-from-20syldev-api) explique le renommage.",
                            },
                        ],
                    },
                },
            ],
        },
        {
            id: "rate-limiting",
            level: 2,
            title: { en: "Rate Limiting", fr: "Limitation de débit" },
            aliases: ["limitation-de-debit"],
            blocks: [
                {
                    type: "p",
                    text: {
                        en: "Some endpoints have rate limiting to prevent abuse. If you exceed the [rate limit](ref:pricing), you'll receive an error response:",
                        fr: "Certains endpoints ont une [limitation de débit](ref:pricing) pour éviter les abus. Si vous dépassez la limite, vous recevrez une réponse d'erreur :",
                    },
                },
                {
                    type: "code",
                    lang: "json",
                    text: '{\n    "message": "Too Many Requests",\n    "error": "You have exceeded the limit of 2000 requests per hour.",\n    "status": 429,\n    "code": "rate_limit_hourly"\n}',
                },
                {
                    type: "p",
                    text: {
                        en: "A `429` carries a `Retry-After` header, the seconds to wait, and one of four messages, each with its own [code](ref:index#error-codes):",
                        fr: "Un `429` porte un en-tête `Retry-After`, le nombre de secondes à attendre, et l'un de quatre messages, chacun avec son propre [code](ref:index#error-codes) :",
                    },
                },
                {
                    type: "list",
                    items: [
                        "`You have exceeded the limit of X requests per hour.` (`rate_limit_hourly`)",
                        "`Too many requests, please slow down.` (`rate_limit_burst`)",
                        "`Global rate limit exceeded.` (`rate_limit_global`)",
                        "`Too many requests from your network.` (`rate_limit_network`)",
                    ],
                },
                {
                    type: "p",
                    text: {
                        en: "The last one is sent to an IPv6 client whose whole `/48` network went over its share, see [Authentication](ref:authentication#rate-limits).",
                        fr: "Le dernier est renvoyé à un client IPv6 dont tout le réseau `/48` a dépassé sa part, voir [Authentification](ref:authentication#rate-limits).",
                    },
                },
                {
                    type: "p",
                    text: {
                        en: "The per-user limit of [chat](ref:chat) and [tic-tac-toe](ref:tic-tac-toe) is not one of them: it answers a `400` with `Rate limit exceeded. Try again in X seconds.`",
                        fr: "La limite par utilisateur du [chat](ref:chat) et du [tic-tac-toe](ref:tic-tac-toe) n'en fait pas partie : elle répond un `400` avec `Rate limit exceeded. Try again in X seconds.`",
                    },
                },
            ],
        },
        {
            id: "error-handling",
            level: 2,
            title: { en: "Error Handling", fr: "Gestion des erreurs" },
            aliases: ["gestion-des-erreurs"],
            blocks: [
                {
                    type: "callout",
                    kind: "warning",
                    title: { en: "Changed in 6.0.0", fr: "Changement en 6.0.0" },
                    body: {
                        en: [
                            {
                                type: "p",
                                text: '`status` is now a **number**. It used to be a string (`"400"`), it is now `400`. A client comparing it to a string will stop matching.',
                            },
                        ],
                        fr: [
                            {
                                type: "p",
                                text: "`status` est désormais un **nombre**. C'était une chaîne (`\"400\"`), c'est maintenant `400`. Un client qui le compare à une chaîne cessera de correspondre.",
                            },
                        ],
                    },
                },
                {
                    type: "p",
                    text: {
                        en: "All endpoints return consistent error responses:",
                        fr: "Tous les endpoints retournent des réponses d'erreur cohérentes :",
                    },
                },
                {
                    type: "code",
                    lang: "json",
                    text: {
                        en: '{\n    "message": "Bad Request",\n    "error": "Description of the error",\n    "status": 400,\n    "code": "invalid_parameter"\n}',
                        fr: '{\n    "message": "Bad Request",\n    "error": "Description de l\'erreur",\n    "status": 400,\n    "code": "invalid_parameter"\n}',
                    },
                },
                {
                    type: "p",
                    text: {
                        en: "`message` is the title of the HTTP status, `error` says what went wrong, `status` is the status as a number and `code` is a stable name for the failure. React to `code` and show `error` to a person: the text of `error` may be reworded, a `code` is meant to stay.",
                        fr: "`message` est le titre du statut HTTP, `error` dit ce qui s'est passé, `status` est le statut sous forme de nombre et `code` est un nom stable de l'échec. Réagissez à `code` et affichez `error` à une personne : le texte de `error` peut être reformulé, un `code` est fait pour rester.",
                    },
                },
                {
                    type: "callout",
                    kind: "tip",
                    title: { en: "New in 6.5.0", fr: "Nouveau en 6.5.0" },
                    body: {
                        en: [
                            {
                                type: "p",
                                text: "`code` is new and exists in v6 only: v4 and v5 answer without it, and a request whose version is unknown, such as `/v9/foo`, is answered in the v6 format. No message and no status changed with it. Every code is listed under [Error Codes](ref:index#error-codes).",
                            },
                        ],
                        fr: [
                            {
                                type: "p",
                                text: "`code` est nouveau et n'existe qu'en v6 : la v4 et la v5 répondent sans lui, et une requête dont la version est inconnue, comme `/v9/foo`, reçoit une réponse au format v6. Aucun message et aucun statut n'a changé avec lui. Chaque code est listé sous [Codes d'erreur](ref:index#error-codes).",
                            },
                        ],
                    },
                },
                {
                    type: "p",
                    text: {
                        en: "Requesting an endpoint that doesn't exist also returns a structured JSON error:",
                        fr: "Requêter un endpoint qui n'existe pas retourne aussi une erreur JSON structurée :",
                    },
                },
                {
                    type: "code",
                    lang: "json",
                    text: '{\n    "message": "Not Found",\n    "error": "Endpoint \'/v6/doesnotexist\' does not exist.",\n    "status": 404,\n    "code": "endpoint_not_found"\n}',
                },
                {
                    type: "p",
                    text: {
                        en: "A `GET` on an endpoint that only accepts `POST` answers `405`, and its `Allow` header lists the methods that work:",
                        fr: "Un `GET` sur un endpoint qui n'accepte que `POST` répond `405`, et son en-tête `Allow` liste les méthodes qui fonctionnent :",
                    },
                },
                {
                    type: "code",
                    lang: "json",
                    text: '{\n    "message": "Method Not Allowed",\n    "error": "This endpoint only supports POST requests.",\n    "status": 405,\n    "code": "method_not_allowed"\n}',
                },
            ],
        },
        {
            id: "error-codes",
            level: 3,
            title: { en: "Error Codes", fr: "Codes d'erreur" },
            aliases: ["codes-d-erreur"],
            blocks: [
                {
                    type: "p",
                    text: {
                        en: "Every error of a v6 answer carries one of these codes. The code names the situation, not the text: two different messages can share a code.",
                        fr: "Chaque erreur d'une réponse v6 porte l'un de ces codes. Le code nomme la situation et non le texte : deux messages différents peuvent partager un code.",
                    },
                },
                {
                    type: "table",
                    head: {
                        en: ["Code", "Status", "When"],
                        fr: ["Code", "Statut", "Quand"],
                    },
                    rows: [
                        [
                            "`missing_parameter`",
                            "`400`",
                            {
                                en: "A required parameter is absent or empty, or a value the route of the endpoint refuses before it runs, such as a size or dimensions that are not numbers or an unknown chart type. The message starts with `Please provide`.",
                                fr: "Un paramètre obligatoire est absent ou vide, ou une valeur que la route de l'endpoint refuse avant son exécution, comme une taille ou des dimensions non numériques ou un type de graphique inconnu. Le message commence par `Please provide`.",
                            },
                        ],
                        [
                            "`invalid_parameter`",
                            "`400`",
                            {
                                en: "Any other `400`: an invalid value caught by the endpoint itself, an unknown option, a limit on a size, or the per-user limit of [chat](ref:chat) and [tic-tac-toe](ref:tic-tac-toe).",
                                fr: "Tout autre `400` : une valeur invalide relevée par l'endpoint lui-même, une option inconnue, une limite de taille, ou la limite par utilisateur du [chat](ref:chat) et du [tic-tac-toe](ref:tic-tac-toe).",
                            },
                        ],
                        [
                            "`malformed_body`",
                            "`400`",
                            {
                                en: "The request body cannot be read as sent: invalid JSON, an aborted request or a wrong length. `error` holds the message of the parser.",
                                fr: "Le corps de la requête ne peut pas être lu tel qu'il a été envoyé : JSON invalide, requête interrompue ou longueur incorrecte. `error` contient le message de l'analyseur.",
                            },
                        ],
                        [
                            "`invalid_token`",
                            "`401`",
                            {
                                en: "The token is unknown, see [Authentication](ref:authentication#invalid-token). The `/logs` route of an instance uses the same code for a wrong `X-Logs-Token`.",
                                fr: "Le token est inconnu, voir [Authentification](ref:authentication#invalid-token). La route `/logs` d'une instance utilise le même code pour un `X-Logs-Token` incorrect.",
                            },
                        ],
                        [
                            "`endpoint_not_found`",
                            "`404`",
                            {
                                en: "The path does not exist, or the endpoint does not answer this method.",
                                fr: "Le chemin n'existe pas, ou l'endpoint ne répond pas à cette méthode.",
                            },
                        ],
                        [
                            "`not_available_in_version`",
                            "`404`",
                            {
                                en: "The endpoint exists, but not in the version requested.",
                                fr: "L'endpoint existe, mais pas dans la version demandée.",
                            },
                        ],
                        [
                            "`version_not_found`",
                            "`404`",
                            {
                                en: "The version in the path does not exist, as in `/v9/foo`.",
                                fr: "La version du chemin n'existe pas, comme dans `/v9/foo`.",
                            },
                        ],
                        [
                            "`method_not_allowed`",
                            "`405`",
                            {
                                en: "A `GET` on an endpoint that only accepts `POST`.",
                                fr: "Un `GET` sur un endpoint qui n'accepte que `POST`.",
                            },
                        ],
                        [
                            "`payload_too_large`",
                            "`413`",
                            {
                                en: "The request body is over 10 KB, or a URL-encoded body has too many fields.",
                                fr: "Le corps de la requête dépasse 10 Ko, ou un corps URL-encodé a trop de champs.",
                            },
                        ],
                        [
                            "`unsupported_media_type`",
                            "`415`",
                            {
                                en: "The body uses a charset or a content encoding the server does not read.",
                                fr: "Le corps utilise un jeu de caractères ou un encodage de contenu que le serveur ne lit pas.",
                            },
                        ],
                        [
                            "`rate_limit_hourly`",
                            "`429`",
                            {
                                en: "Your hourly quota is used up.",
                                fr: "Votre quota horaire est épuisé.",
                            },
                        ],
                        [
                            "`rate_limit_burst`",
                            "`429`",
                            {
                                en: "Too many requests in 10 seconds.",
                                fr: "Trop de requêtes en 10 secondes.",
                            },
                        ],
                        [
                            "`rate_limit_network`",
                            "`429`",
                            {
                                en: "Your whole IPv6 `/48` network went over its share.",
                                fr: "Tout votre réseau IPv6 `/48` a dépassé sa part.",
                            },
                        ],
                        [
                            "`rate_limit_global`",
                            "`429`",
                            {
                                en: "The instance as a whole reached its hourly budget.",
                                fr: "L'instance dans son ensemble a atteint son budget horaire.",
                            },
                        ],
                        [
                            "`internal_error`",
                            "`500`",
                            {
                                en: "An unexpected error of the server.",
                                fr: "Une erreur inattendue du serveur.",
                            },
                        ],
                    ],
                    kind: "definition",
                },
                {
                    type: "p",
                    text: {
                        en: "A parameter that an endpoint checks itself, once it runs, answers `invalid_parameter` even when the message says `Please provide`: `value` of [/validate](ref:validate) and `target` of [/time](ref:time) are two of them.",
                        fr: "Un paramètre qu'un endpoint vérifie lui-même, une fois lancé, répond `invalid_parameter` même quand le message dit `Please provide` : `value` de [/validate](ref:validate) et `target` de [/time](ref:time) en sont deux.",
                    },
                },
                {
                    type: "p",
                    text: {
                        en: "`message` is the title of the status: `Bad Request` (400), `Unauthorized` (401), `Forbidden` (403), `Not Found` (404), `Method Not Allowed` (405), `Conflict` (409), `Payload Too Large` (413), `Unsupported Media Type` (415), `Unprocessable Entity` (422), `Too Many Requests` (429), `Internal Server Error` (500), `Bad Gateway` (502), `Service Unavailable` (503) and `Gateway Timeout` (504). Any other status is titled `Error`.",
                        fr: "`message` est le titre du statut : `Bad Request` (400), `Unauthorized` (401), `Forbidden` (403), `Not Found` (404), `Method Not Allowed` (405), `Conflict` (409), `Payload Too Large` (413), `Unsupported Media Type` (415), `Unprocessable Entity` (422), `Too Many Requests` (429), `Internal Server Error` (500), `Bad Gateway` (502), `Service Unavailable` (503) et `Gateway Timeout` (504). Tout autre statut est intitulé `Error`.",
                    },
                },
            ],
        },
        {
            id: "response-headers",
            level: 3,
            title: { en: "Response Headers", fr: "En-têtes de réponse" },
            aliases: ["en-tetes-de-reponse"],
            blocks: [
                {
                    type: "p",
                    text: {
                        en: "Besides the [rate limit headers](ref:authentication#rate-limit-headers), an answer can carry these headers, in every version:",
                        fr: "Outre les [en-têtes de limitation de débit](ref:authentication#rate-limit-headers), une réponse peut porter ces en-têtes, dans toutes les versions :",
                    },
                },
                {
                    type: "table",
                    head: {
                        en: ["Header", "Sent on", "Meaning"],
                        fr: ["En-tête", "Envoyé sur", "Signification"],
                    },
                    rows: [
                        [
                            "`X-Robots-Tag: noindex`",
                            {
                                en: "Every answer, errors included",
                                fr: "Toute réponse, erreurs comprises",
                            },
                            {
                                en: "Asks search engines not to index the answers: the API sends data, not web pages. It is a request to crawlers and not an access control, and nothing changes for the callers.",
                                fr: "Demande aux moteurs de recherche de ne pas indexer les réponses : l'API envoie des données et non des pages web. C'est une demande faite aux robots et non un contrôle d'accès, et rien ne change pour les appelants.",
                            },
                        ],
                        [
                            "`Allow: POST, OPTIONS`",
                            "`405`",
                            {
                                en: "The methods that the endpoint accepts.",
                                fr: "Les méthodes que l'endpoint accepte.",
                            },
                        ],
                        [
                            "`WWW-Authenticate: Bearer`",
                            {
                                en: "`401` of an unknown token",
                                fr: "`401` d'un token inconnu",
                            },
                            {
                                en: "The token goes in an `Authorization: Bearer` header, see [Authentication](ref:authentication#invalid-token).",
                                fr: "Le token se passe dans un en-tête `Authorization: Bearer`, voir [Authentification](ref:authentication#invalid-token).",
                            },
                        ],
                    ],
                    kind: "definition",
                },
                {
                    type: "p",
                    text: {
                        en: "A script running in a browser can read `X-Captcha-Text`, `X-Captcha-Token`, the three `X-RateLimit` headers, `Retry-After`, `Allow` and `WWW-Authenticate`: the API exposes them through CORS.",
                        fr: "Un script exécuté dans un navigateur peut lire `X-Captcha-Text`, `X-Captcha-Token`, les trois en-têtes `X-RateLimit`, `Retry-After`, `Allow` et `WWW-Authenticate` : l'API les expose par CORS.",
                    },
                },
            ],
        },
        {
            id: "other-versions",
            level: 2,
            title: { en: "Other Versions", fr: "Autres versions" },
            aliases: ["autres-versions"],
            blocks: [
                {
                    type: "list",
                    items: [
                        {
                            en: "[v5 Documentation](ref:v5/index) - Previous stable version",
                            fr: "[Documentation v5](ref:v5/index) - Version stable précédente",
                        },
                        {
                            en: "[v4 Documentation](ref:v4/index) - Legacy version",
                            fr: "[Documentation v4](ref:v4/index) - Ancienne version",
                        },
                    ],
                },
                {
                    type: "callout",
                    kind: "tip",
                    title: { en: "New in 6.5.0", fr: "Nouveau en 6.5.0" },
                    body: {
                        en: [
                            {
                                type: "p",
                                text: "6.5.0 adds [/contrast](ref:contrast), the WCAG contrast ratio of two colors, and gives every error of v6 a `code`, see [Error Codes](ref:index#error-codes). A `429` of the burst limit now carries the exact wait in `Retry-After` and the quota headers. See the [6.5.0 changelog](ref:changelog/6.5.0).",
                            },
                        ],
                        fr: [
                            {
                                type: "p",
                                text: "La 6.5.0 ajoute [/contrast](ref:contrast), le ratio de contraste WCAG de deux couleurs, et donne un `code` à chaque erreur de la v6, voir [Codes d'erreur](ref:index#error-codes). Un `429` de la limite de burst porte maintenant l'attente exacte dans `Retry-After` et les en-têtes de quota. Voir le [changelog de la 6.5.0](ref:changelog/6.5.0).",
                            },
                        ],
                    },
                },
            ],
        },
    ],
};
