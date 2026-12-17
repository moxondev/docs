import type { Page } from "@/types/content";

export const page: Page = {
    version: "v6",
    id: "authentication",
    kind: "article",
    title: { en: "Authentication", fr: "Authentification" },
    lead: {
        en: "The moxon API identifies your plan from a Bearer token in the `Authorization` header. `GET /auth` returns the tier and limits, and no token means the Free tier.",
        fr: "L'API moxon identifie votre plan par un token Bearer (en-tête `Authorization`). `GET /auth` retourne le tier et les limites. Sans token, c'est l'offre Gratuit.",
    },
    updated: "2026-12-17",
    sections: [
        { id: "", blocks: [] },
        {
            id: "usage",
            level: 2,
            title: { en: "Usage", fr: "Utilisation" },
            aliases: ["utilisation"],
            blocks: [
                {
                    type: "p",
                    text: {
                        en: "To authenticate your requests, include your API key in the `Authorization` header:",
                        fr: "Pour authentifier vos requêtes, incluez votre clé API dans le header `Authorization` :",
                    },
                },
                {
                    type: "code",
                    lang: "bash",
                    text: {
                        en: 'curl -H "Authorization: Bearer YOUR_API_KEY" https://api.moxon.dev/v6/infos',
                        fr: 'curl -H "Authorization: Bearer VOTRE_CLE_API" https://api.moxon.dev/v6/infos',
                    },
                },
            ],
        },
        {
            id: "checking-your-plan",
            level: 2,
            title: { en: "Checking Your Plan", fr: "Vérifier son offre" },
            aliases: ["verifier-son-offre"],
            blocks: [
                {
                    type: "p",
                    text: {
                        en: "Use `GET /auth` to check which tier a token resolves to, along with its limits:",
                        fr: "Utilisez `GET /auth` pour vérifier le tier auquel un token correspond, ainsi que ses limites :",
                    },
                },
                {
                    type: "code",
                    lang: "bash",
                    text: {
                        en: 'curl -H "Authorization: Bearer YOUR_API_KEY" https://api.moxon.dev/auth',
                        fr: 'curl -H "Authorization: Bearer VOTRE_CLE_API" https://api.moxon.dev/auth',
                    },
                },
                {
                    type: "code",
                    lang: "json",
                    text: '{\n    "authenticated": true,\n    "tier": "pro",\n    "limits": {\n        "hourly": 6000,\n        "burst": 120\n    }\n}',
                },
                {
                    type: "p",
                    text: {
                        en: "Without a token, it returns the `default` tier instead of an error:",
                        fr: "Sans token, elle retourne le tier `default` au lieu d'une erreur :",
                    },
                },
                {
                    type: "code",
                    lang: "json",
                    text: '{\n    "authenticated": false,\n    "tier": "default",\n    "limits": {\n        "hourly": 2000,\n        "burst": 50\n    }\n}',
                },
                {
                    type: "p",
                    text: {
                        en: "An invalid token returns the same `401` shown below.",
                        fr: "Un token invalide retourne la même erreur `401` que ci-dessous.",
                    },
                },
            ],
        },
        {
            id: "rate-limits",
            level: 2,
            title: { en: "Rate Limits", fr: "Limites de requêtes" },
            aliases: ["limites-de-requetes"],
            blocks: [
                {
                    type: "table",
                    head: {
                        en: ["Plan", "Requests/hour", "Burst/10s"],
                        fr: ["Plan", "Requêtes/heure", "Burst/10s"],
                    },
                    rows: [
                        ["Free", { en: "2,000", fr: "2 000" }, "50"],
                        ["Advanced", { en: "3,500", fr: "3 500" }, "80"],
                        ["Pro", { en: "6,000", fr: "6 000" }, "120"],
                        ["Business", { en: "10,000", fr: "10 000" }, "200"],
                    ],
                    kind: "matrix",
                },
                {
                    type: "callout",
                    kind: "tip",
                    title: { en: "Burst Limit", fr: "Limite de burst" },
                    body: {
                        en: [
                            {
                                type: "p",
                                text: "The burst limit prevents sending too many requests in a short window: more than the burst of your plan within a sliding 10-second window. If you exceed it, you receive a `429 Too Many Requests` response whose `error` is `Too many requests, please slow down.` and whose `code` is `rate_limit_burst`.",
                            },
                            {
                                type: "p",
                                text: "`Retry-After` holds the exact wait in whole seconds, between 1 and 10. Requests refused this way still count in the 10-second window, so a client that keeps sending stays refused: wait for the `Retry-After` delay. The answer also carries the [quota headers](#rate-limit-headers) of your hourly quota, and the refused request does not use that quota.",
                            },
                        ],
                        fr: [
                            {
                                type: "p",
                                text: "La limite de burst empêche l'envoi de trop de requêtes dans un court laps de temps : plus que le burst de votre offre dans une fenêtre glissante de 10 secondes. Si vous la dépassez, vous recevez une réponse `429 Too Many Requests` dont l'`error` est `Too many requests, please slow down.` et dont le `code` est `rate_limit_burst`.",
                            },
                            {
                                type: "p",
                                text: "`Retry-After` donne l'attente exacte en secondes entières, entre 1 et 10. Les requêtes refusées de cette façon comptent toujours dans la fenêtre de 10 secondes : un client qui continue d'envoyer reste refusé, attendez donc le délai de `Retry-After`. La réponse porte aussi les [en-têtes de quota](#rate-limit-headers) de votre quota horaire, et la requête refusée n'utilise pas ce quota.",
                            },
                        ],
                    },
                },
                {
                    type: "callout",
                    kind: "info",
                    title: {
                        en: "How requests are counted",
                        fr: "Comment les requêtes sont comptées",
                    },
                    body: {
                        en: [
                            { type: "p", text: "Limits apply per client address:" },
                            {
                                type: "list",
                                items: [
                                    "An IPv6 client is counted by its `/64` block, so changing address inside it does not reset the quota. An IPv4-mapped IPv6 address counts as its IPv4 address.",
                                    "All the `/64` blocks of one `/48` network share four times the hourly quota of the plan (8,000 requests per hour on Free). Beyond it, the API answers `429` with `Too many requests from your network.` (`rate_limit_network`), a `Retry-After` header and the three `X-RateLimit` headers of the quota of your own address.",
                                    "The hourly quota follows the UTC clock hour, and it counts the requests it refuses: past the limit, the API answers `429` with `You have exceeded the limit of 2000 requests per hour.` (`rate_limit_hourly`, the number of your plan) until the next full hour. The instance-wide limit answers `429` with `Global rate limit exceeded.` (`rate_limit_global`).",
                                    "The limiter runs before the body is read, so a request with a malformed body or a body larger than 10 KB counts against your quota like any other. The instance-wide limit counts only the requests that were admitted.",
                                ],
                            },
                        ],
                        fr: [
                            { type: "p", text: "Les limites s'appliquent par adresse de client :" },
                            {
                                type: "list",
                                items: [
                                    "Un client IPv6 est compté par son bloc `/64` : changer d'adresse à l'intérieur de ce bloc ne remet pas le quota à zéro. Une adresse IPv6 mappée IPv4 compte comme son adresse IPv4.",
                                    "Tous les blocs `/64` d'un même réseau `/48` se partagent quatre fois le quota horaire de l'offre (8 000 requêtes par heure en Gratuit). Au-delà, l'API répond `429` avec `Too many requests from your network.` (`rate_limit_network`), un en-tête `Retry-After` et les trois en-têtes `X-RateLimit` du quota de votre propre adresse.",
                                    "Le quota horaire suit l'heure pleine UTC et compte aussi les requêtes qu'il refuse : au-delà de la limite, l'API répond `429` avec `You have exceeded the limit of 2000 requests per hour.` (`rate_limit_hourly`, le nombre de votre offre) jusqu'à l'heure pleine suivante. La limite globale de l'instance répond `429` avec `Global rate limit exceeded.` (`rate_limit_global`).",
                                    "Le limiteur s'exécute avant la lecture du corps : une requête dont le corps est mal formé ou dépasse 10 Ko est comptée dans votre quota comme n'importe quelle autre. La limite globale de l'instance ne compte que les requêtes admises.",
                                ],
                            },
                        ],
                    },
                },
                {
                    type: "p",
                    text: {
                        en: "See the [Pricing](ref:pricing) page for more details.",
                        fr: "Voir la page [Tarification](ref:pricing) pour plus de détails.",
                    },
                },
            ],
        },
        {
            id: "rate-limit-headers",
            level: 3,
            title: { en: "Rate Limit Headers", fr: "En-têtes de limite" },
            aliases: ["en-tetes-de-limite"],
            blocks: [
                {
                    type: "p",
                    text: {
                        en: "The three `X-RateLimit` headers carry your current quota, so a client can pace itself instead of discovering its limit by hitting it. They are on every answer the limiter lets through, and on the hourly, network and burst `429`.",
                        fr: "Les trois en-têtes `X-RateLimit` portent votre quota courant, ce qui permet à un client de s'auto-réguler au lieu de découvrir sa limite en la dépassant. Ils sont sur chaque réponse que le limiteur laisse passer, ainsi que sur les `429` horaire, réseau et de burst.",
                    },
                },
                {
                    type: "p",
                    text: {
                        en: "They are absent on the `401` of an invalid Bearer token (the `401` of `/logs` is sent after the limiter and carries them), on the global `429` (which carries only `Retry-After`), on CORS preflights, on `/robots.txt` and on `/favicon.ico`.",
                        fr: "Ils sont absents du `401` d'un token Bearer invalide (le `401` de `/logs` est envoyé après le limiteur et les porte), du `429` global (qui ne porte que `Retry-After`), des requêtes préliminaires CORS, de `/robots.txt` et de `/favicon.ico`.",
                    },
                },
                {
                    type: "table",
                    head: { en: ["Header", "Description"], fr: ["En-tête", "Description"] },
                    rows: [
                        [
                            "`X-RateLimit-Limit`",
                            {
                                en: "Requests allowed in the current window",
                                fr: "Nombre de requêtes autorisées dans la fenêtre courante",
                            },
                        ],
                        [
                            "`X-RateLimit-Remaining`",
                            {
                                en: "Requests left in the current window",
                                fr: "Nombre de requêtes restantes dans la fenêtre courante",
                            },
                        ],
                        [
                            "`X-RateLimit-Reset`",
                            {
                                en: "When the window resets, in epoch seconds: the next full UTC hour",
                                fr: "Moment où la fenêtre est réinitialisée, en secondes epoch : la prochaine heure pleine UTC",
                            },
                        ],
                        [
                            "`Retry-After`",
                            {
                                en: "Whole seconds to wait before retrying (at least 1), sent only on a `429`",
                                fr: "Secondes entières à attendre avant de réessayer (au moins 1), envoyé uniquement sur `429`",
                            },
                        ],
                    ],
                    kind: "definition",
                },
                {
                    type: "callout",
                    kind: "tip",
                    title: { en: "New in 6.0.0", fr: "Nouveau en 6.0.0" },
                    body: {
                        en: [
                            {
                                type: "p",
                                text: "These headers did not exist before 6.0.0. Read `X-RateLimit-Remaining` on every response and slow down as it approaches zero, rather than waiting for a `429`.",
                            },
                        ],
                        fr: [
                            {
                                type: "p",
                                text: "Ces en-têtes n'existaient pas avant la 6.0.0. Lisez `X-RateLimit-Remaining` sur chaque réponse et ralentissez à l'approche de zéro, plutôt que d'attendre un `429`.",
                            },
                        ],
                    },
                },
                {
                    type: "callout",
                    kind: "tip",
                    title: { en: "Changed in 6.5.0", fr: "Changement en 6.5.0" },
                    body: {
                        en: [
                            {
                                type: "p",
                                text: "A `429` caused by the burst limit now carries the same quota headers as the hourly and network refusals, and a `Retry-After` that is the exact wait instead of a fixed 10 seconds.",
                            },
                        ],
                        fr: [
                            {
                                type: "p",
                                text: "Un `429` dû à la limite de burst porte désormais les mêmes en-têtes de quota que les refus horaire et réseau, et un `Retry-After` qui est l'attente exacte au lieu de 10 secondes fixes.",
                            },
                        ],
                    },
                },
            ],
        },
        {
            id: "error-responses",
            level: 2,
            title: { en: "Error Responses", fr: "Réponses d'erreur" },
            aliases: ["reponses-d-erreur"],
            blocks: [],
        },
        {
            id: "invalid-token",
            level: 3,
            title: { en: "Invalid Token", fr: "Token invalide" },
            aliases: ["token-invalide"],
            blocks: [
                {
                    type: "p",
                    text: {
                        en: "If the provided token is incorrect or expired:",
                        fr: "Si le token fourni est incorrect ou expiré :",
                    },
                },
                {
                    type: "code",
                    lang: "json",
                    text: '{\n    "message": "Unauthorized",\n    "error": "Invalid token.",\n    "status": 401,\n    "code": "invalid_token"\n}',
                },
                {
                    type: "p",
                    text: {
                        en: "The answer carries the header `WWW-Authenticate: Bearer`, which a browser script can read because it is exposed through CORS, and `GET /auth` answers the same way. A request with no token is never challenged: it uses the Free tier. The `/logs` route of an [instance](ref:instance) reads its token from `X-Logs-Token` and sends no challenge. The `code` field is listed in the [error codes](ref:index#error-codes).",
                        fr: "La réponse porte l'en-tête `WWW-Authenticate: Bearer`, lisible par un script de navigateur car il est exposé par CORS, et `GET /auth` répond de la même façon. Une requête sans token n'est jamais contestée : elle utilise l'offre Gratuit. La route `/logs` d'une [instance](ref:instance) lit son token dans `X-Logs-Token` et n'envoie aucun challenge. Le champ `code` est décrit dans les [codes d'erreur](ref:index#error-codes).",
                    },
                },
            ],
        },
        {
            id: "no-token",
            level: 3,
            title: { en: "No Token", fr: "Aucun token" },
            aliases: ["aucun-token"],
            blocks: [
                {
                    type: "callout",
                    kind: "warning",
                    title: "Note",
                    body: {
                        en: [
                            {
                                type: "p",
                                text: "If no token is provided, the request is treated as unauthenticated and uses the [Free](ref:pricing#plans) tier limits (2,000 requests/hour).",
                            },
                        ],
                        fr: [
                            {
                                type: "p",
                                text: "Si aucun token n'est fourni, la requête est traitée comme non authentifiée et utilise les limites de l'offre [Gratuit](ref:pricing#plans) (2 000 requêtes/heure).",
                            },
                        ],
                    },
                },
            ],
        },
        {
            id: "getting-an-api-key",
            level: 2,
            title: { en: "Getting an API Key", fr: "Obtenir une clé API" },
            aliases: ["obtenir-une-cle-api"],
            blocks: [
                {
                    type: "p",
                    text: {
                        en: "To obtain an API key, purchase a plan on the [Pricing](ref:pricing) page. Your unique token will be sent to your email after purchase.",
                        fr: "Pour obtenir une clé API, achetez un plan sur la page [Tarification](ref:pricing). Votre token unique sera envoyé à votre email après l'achat.",
                    },
                },
            ],
        },
    ],
};
