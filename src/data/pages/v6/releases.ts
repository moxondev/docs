import type { Page } from "@/types/content";

export const releases: Record<string, Page> = {
    "6.6.0": {
        version: "v6",
        id: "changelog/6.6.0",
        kind: "release",
        title: { en: "6.6.0", fr: "6.6.0" },
        updated: "2026-12-18",
        release: {
            version: "6.6.0",
            url: "https://github.com/moxondev/api/releases/tag/6.6.0",
            summary: {
                en: "New `/plate` endpoint: fake and probable licence plates for five countries, in `v6`.",
                fr: "Nouvel endpoint `/plate` : des plaques d'immatriculation fictives ou probables pour cinq pays, en `v6`.",
            },
        },
        sections: [
            { id: "", blocks: [] },
            {
                id: "api",
                level: 2,
                title: { en: "API", fr: "API" },
                blocks: [],
            },
            {
                id: "endpoints",
                level: 3,
                title: { en: "Endpoints", fr: "Endpoints" },
                blocks: [
                    {
                        type: "list",
                        items: [
                            {
                                en: "New **[GET /plate](ref:plate)** in `v6`: it draws licence plates for five countries. `country` takes `fr`, `de`, `es`, `it` or `uk`, in any case, and `gb` as `uk`; when it is absent or empty, one country is drawn at random for the whole answer. `mode` is `fake`, the default, or `probable`, and `count` is an integer from `1` to `10`, `1` by default. No parameter is required. It answers `plates`, an array of `count` plates, each with `plate`, written with its separators, `compact`, without them, `country`, `countryCode`, `mode`, `format` and `rule`.",
                                fr: "Nouveau **[GET /plate](ref:plate)** en `v6` : il tire des plaques d'immatriculation de cinq pays. `country` prend `fr`, `de`, `es`, `it` ou `uk`, en majuscules ou en minuscules, et `gb` comme `uk` ; absent ou vide, un pays est tiré au hasard pour toute la réponse. `mode` vaut `fake`, par défaut, ou `probable`, et `count` est un entier de `1` à `10`, `1` par défaut. Aucun paramètre n'est obligatoire. Il répond `plates`, un tableau de `count` plaques, chacune avec `plate`, écrite avec ses séparateurs, `compact`, sans eux, `country`, `countryCode`, `mode`, `format` et `rule`.",
                            },
                            {
                                en: "In `fake` mode, a plate keeps the format of its country but breaks a rule that the registration authority never relaxes, so no vehicle can carry it, and `rule` names that rule. For Italy, this holds for the sequential series only: the personalised plates planned from 2028 may break the rule. In `probable` mode, a plate follows every rule and stays below the series issued so far, so it may match a real vehicle, and `rule` is `null`. The answer is random, and a batch is not checked for duplicates. Never use a `probable` plate to make a plate or to identify anyone.",
                                fr: "En mode `fake`, une plaque garde le format de son pays mais enfreint une règle que l'autorité d'immatriculation ne lève jamais : aucun véhicule ne peut la porter, et `rule` nomme cette règle. Pour l'Italie, cela vaut pour les séries séquentielles seulement : les plaques personnalisées prévues à partir de 2028 pourront enfreindre la règle. En mode `probable`, une plaque respecte toutes les règles et reste en deçà des séries délivrées à ce jour : elle peut correspondre à un véhicule réel, et `rule` vaut `null`. La réponse est aléatoire, et un lot n'est pas vérifié pour écarter les doublons. N'utilisez jamais une plaque `probable` pour fabriquer une plaque ni pour identifier quelqu'un.",
                            },
                            {
                                en: 'A parameter that is not valid answers `400` with the code `invalid_parameter` and one of these messages: `Unknown country code "xx". Supported: de, es, fr, it, uk`, `Mode must be "fake" or "probable"`, `Count must be an integer between 1 and 10`, or `Please provide a valid country (&country={code})` when `country` is given twice.',
                                fr: 'Un paramètre invalide répond `400` avec le code `invalid_parameter` et l\'un de ces messages : `Unknown country code "xx". Supported: de, es, fr, it, uk`, `Mode must be "fake" or "probable"`, `Count must be an integer between 1 and 10`, ou `Please provide a valid country (&country={code})` quand `country` est donné deux fois.',
                            },
                            {
                                en: "Nothing else changes: `v4` and `v5` do not have `/plate` and answer `404` with `Endpoint not available in v4.` or `Endpoint not available in v5.`, and no other endpoint is touched.",
                                fr: "Rien d'autre ne change : la `v4` et la `v5` n'ont pas `/plate` et répondent `404` avec `Endpoint not available in v4.` ou `Endpoint not available in v5.`, et aucun autre endpoint n'est touché.",
                            },
                        ],
                    },
                ],
            },
            {
                id: "manifest",
                level: 3,
                title: { en: "Manifest", fr: "Manifest" },
                blocks: [
                    {
                        type: "list",
                        items: [
                            {
                                en: "The **[manifest](ref:manifest)** export now lists **44 entries** for **43 endpoints**: `plate` is declared, in the `fakeData` category, from `v6`, with no required parameter.",
                                fr: "L'export **[manifest](ref:manifest)** compte désormais **44 entrées** pour **43 endpoints** : `plate` y est déclaré, dans la catégorie `fakeData`, à partir de la `v6`, sans paramètre obligatoire.",
                            },
                        ],
                    },
                ],
            },
            {
                id: "package",
                level: 3,
                title: { en: "Package", fr: "Paquet" },
                blocks: [
                    {
                        type: "list",
                        items: [
                            {
                                en: 'New **`plate`** export, available from `@moxon/api/v6` and from the package root, which resolves to it: it takes `country`, `count` and `mode`, and returns the same object as the HTTP answer. It throws an `Error` with the message of the HTTP `400`, such as `Unknown country code "xx". Supported: de, es, fr, it, uk`. `@moxon/api/v4` and `@moxon/api/v5` do not export it.',
                                fr: 'Nouvel export **`plate`**, disponible depuis `@moxon/api/v6` et depuis la racine du paquet, qui y mène : il prend `country`, `count` et `mode`, et renvoie le même objet que la réponse HTTP. Il lève une `Error` avec le message du `400` HTTP, comme `Unknown country code "xx". Supported: de, es, fr, it, uk`. `@moxon/api/v4` et `@moxon/api/v5` ne l\'exportent pas.',
                            },
                        ],
                    },
                ],
            },
            {
                id: "documentation",
                level: 2,
                title: { en: "Documentation", fr: "Documentation" },
                blocks: [
                    {
                        type: "list",
                        items: [
                            {
                                en: "The new **[Licence Plate Generation](ref:plate)** page documents the parameters, the two modes, the countries, the fields of the answer, the examples and every error message, with a Try panel.",
                                fr: "La nouvelle page **[Génération de plaques d'immatriculation](ref:plate)** documente les paramètres, les deux modes, les pays, les champs de la réponse, les exemples et chaque message d'erreur, avec un panneau Try.",
                            },
                            {
                                en: "The **[Address Generation](ref:address)** and **[Personal Information Generation](ref:personal)** pages link to **[Licence Plate Generation](ref:plate)**.",
                                fr: "Les pages **[Génération d'adresses](ref:address)** et **[Génération d'informations personnelles](ref:personal)** renvoient vers **[Génération de plaques d'immatriculation](ref:plate)**.",
                            },
                            {
                                en: "The **[API Information](ref:infos)** page announces `59` endpoints.",
                                fr: "La page **[Informations sur l'API](ref:infos)** annonce `59` endpoints.",
                            },
                            {
                                en: "The **[Manifest](ref:manifest)** page counts `44` entries for `43` endpoints and lists `plate` in Fake data.",
                                fr: "La page **[Manifest](ref:manifest)** compte `44` entrées pour `43` endpoints et liste `plate` dans Données fictives.",
                            },
                            {
                                en: "The **[Instance](ref:instance)** page lists the Docker tags `6.6.0`, `6.6` and `6`.",
                                fr: "La page **[Instance](ref:instance)** liste les tags Docker `6.6.0`, `6.6` et `6`.",
                            },
                            {
                                en: "The catalogue now lists `52` endpoints, `7` of them in Fake data.",
                                fr: "Le catalogue compte désormais `52` endpoints, dont `7` dans Données fictives.",
                            },
                        ],
                    },
                ],
            },
        ],
    },
    "6.5.0": {
        version: "v6",
        id: "changelog/6.5.0",
        kind: "release",
        title: { en: "6.5.0", fr: "6.5.0" },
        updated: "2026-12-17",
        release: {
            version: "6.5.0",
            url: "https://github.com/moxondev/api/releases/tag/6.5.0",
            summary: {
                en: "New `/contrast` endpoint, error `code` in `v6`, a shared limiter, stricter limits, no `edge` image.",
                fr: "Nouvel endpoint `/contrast`, `code` d'erreur en `v6`, limiteur partagé, limites strictes, plus d'image `edge`.",
            },
        },
        sections: [
            { id: "", blocks: [] },
            {
                id: "api",
                level: 2,
                title: { en: "API", fr: "API" },
                blocks: [],
            },
            {
                id: "endpoints",
                level: 3,
                title: { en: "Endpoints", fr: "Endpoints" },
                blocks: [
                    {
                        type: "list",
                        items: [
                            {
                                en: "New **[GET /contrast](ref:contrast)** in `v6`: it computes the WCAG contrast ratio of two colors. `fg` and `bg` are both required and take `6` hexadecimal digits, with or without the `#` (written `%23` in a URL) and in any case; a three-digit color is refused, as in `/color`. It answers the two colors as `#rrggbb`, the `ratio`, from `1` to `21`, and the levels it reaches: `aa` and `aaa`, each with `normal` and `large`, and `ui`.",
                                fr: "Nouveau **[GET /contrast](ref:contrast)** en `v6` : il calcule le ratio de contraste WCAG de deux couleurs. `fg` et `bg` sont obligatoires et prennent `6` chiffres hexadécimaux, avec ou sans `#` (écrit `%23` dans une URL) et en majuscules ou en minuscules ; une couleur de trois chiffres est refusée, comme dans `/color`. Il répond les deux couleurs au format `#rrggbb`, le `ratio`, de `1` à `21`, et les niveaux atteints : `aa` et `aaa`, chacun avec `normal` et `large`, et `ui`.",
                            },
                            {
                                en: "The `ratio` is truncated to two decimals, never rounded, and the levels are tested on the exact ratio: `aa.normal` needs `4.5`, `aa.large` `3`, `aaa.normal` `7`, `aaa.large` `4.5` and `ui` `3`. A ratio shown as `4.49` therefore never passes `aa.normal`.",
                                fr: "Le `ratio` est tronqué à deux décimales, jamais arrondi, et les niveaux sont testés sur le ratio exact : `aa.normal` demande `4.5`, `aa.large` `3`, `aaa.normal` `7`, `aaa.large` `4.5` et `ui` `3`. Un ratio affiché `4.49` ne passe donc jamais `aa.normal`.",
                            },
                            {
                                en: "A missing color answers `400` with `Please provide a foreground color (?fg=#767676)` or `Please provide a background color (&bg=#ffffff)`, an invalid one with `Invalid HEX color (use #RRGGBB)`. `v4` and `v5` do not have `/contrast` and answer `404` with `Endpoint not available in v4.` or `Endpoint not available in v5.`.",
                                fr: "Une couleur absente répond `400` avec `Please provide a foreground color (?fg=#767676)` ou `Please provide a background color (&bg=#ffffff)`, une couleur invalide avec `Invalid HEX color (use #RRGGBB)`. La `v4` et la `v5` n'ont pas `/contrast` et répondent `404` avec `Endpoint not available in v4.` ou `Endpoint not available in v5.`.",
                            },
                        ],
                    },
                ],
            },
            {
                id: "errors",
                level: 3,
                title: { en: "Errors", fr: "Erreurs" },
                blocks: [
                    {
                        type: "list",
                        items: [
                            {
                                en: "**A `code` in the error body**: a `v6` error now has a fourth field after `message`, `error` and `status`, a stable name for the failure that can be compared, unlike the text of `error`. The `15` codes are listed in **[Error Handling](ref:index#error-codes)**. No message and no status changed, except that a `415` is now titled `Unsupported Media Type` instead of `Error`: a client that reads only `message`, `error` and `status` keeps working. The bodies of `v4` and `v5` carry no `code` and are otherwise unchanged.",
                                fr: "**Un `code` dans le corps d'erreur** : une erreur `v6` a désormais un quatrième champ après `message`, `error` et `status`, un nom stable de l'erreur qu'on peut comparer, contrairement au texte de `error`. Les `15` codes sont listés dans **[Gestion des erreurs](ref:index#error-codes)**. Aucun message ni aucun statut n'a changé, sauf qu'un `415` a désormais pour titre `Unsupported Media Type` au lieu de `Error` : un client qui ne lit que `message`, `error` et `status` continue de fonctionner. Les corps de la `v4` et de la `v5` ne portent pas de `code` et sont par ailleurs inchangés.",
                            },
                            {
                                en: "**Unknown version**: a request whose version does not exist, such as `/v9/foo`, is answered in the `v6` format, with the code `version_not_found`.",
                                fr: "**Version inconnue** : une requête dont la version n'existe pas, comme `/v9/foo`, reçoit une réponse au format `v6`, avec le code `version_not_found`.",
                            },
                            {
                                en: "**Status titles**: `message` now names `403` `Forbidden`, `409` `Conflict`, `415` `Unsupported Media Type`, `422` `Unprocessable Entity`, `502` `Bad Gateway`, `503` `Service Unavailable` and `504` `Gateway Timeout`, on every version, in addition to the seven it already named. Any other status is titled `Error`. No endpoint answers `403`, `409`, `422`, `502`, `503` or `504` today.",
                                fr: "**Titres des statuts** : `message` nomme désormais `403` `Forbidden`, `409` `Conflict`, `415` `Unsupported Media Type`, `422` `Unprocessable Entity`, `502` `Bad Gateway`, `503` `Service Unavailable` et `504` `Gateway Timeout`, sur toutes les versions, en plus des sept qu'il nommait déjà. Tout autre statut a pour titre `Error`. Aucun endpoint ne répond `403`, `409`, `422`, `502`, `503` ni `504` aujourd'hui.",
                            },
                            {
                                en: "**Request bodies**: in `v6`, the failures of the body parser are named, with its own message kept. A body that is not valid JSON answers `400` with `malformed_body`, a body over `10` KB answers `413` with `payload_too_large`, and an unsupported charset or content encoding answers `415` with `unsupported_media_type`.",
                                fr: "**Corps de requête** : en `v6`, les échecs de la lecture du corps sont nommés, avec le message de l'analyseur conservé. Un corps qui n'est pas du JSON valide répond `400` avec `malformed_body`, un corps de plus de `10` Ko répond `413` avec `payload_too_large`, et un jeu de caractères ou un encodage de contenu non pris en charge répond `415` avec `unsupported_media_type`.",
                            },
                            {
                                en: "**Options of three endpoints**: for the `method` of **[/algorithms](ref:algorithms)**, the `operation` of **[/matrix](ref:matrix)** and the `type` of **[/validate](ref:validate)**, in `v6`, an absent option now answers `missing_parameter` and an unknown one `invalid_parameter`. The text and the `400` status are the same in both cases, on every version.",
                                fr: "**Options de trois endpoints** : pour le `method` de **[/algorithms](ref:algorithms)**, l'`operation` de **[/matrix](ref:matrix)** et le `type` de **[/validate](ref:validate)**, en `v6`, une option absente répond désormais `missing_parameter` et une option inconnue `invalid_parameter`. Le texte et le statut `400` sont les mêmes dans les deux cas, sur toutes les versions.",
                            },
                        ],
                    },
                ],
            },
            {
                id: "limits",
                level: 3,
                title: { en: "Rate limits", fr: "Limites de débit" },
                blocks: [
                    {
                        type: "list",
                        items: [
                            {
                                en: "**Counting**: the HTTP rate limiter now counts with [`@moxon/limiter`](https://github.com/moxondev/limiter). The headers and the messages are the same. The per-user limits of **[/chat](ref:chat)** and **[/tic-tac-toe](ref:tic-tac-toe)**, `50` calls per `10` seconds for a username, are not part of it and stay as they were.",
                                fr: "**Comptage** : le limiteur HTTP compte désormais avec [`@moxon/limiter`](https://github.com/moxondev/limiter). Les en-têtes et les messages sont les mêmes. Les limites par utilisateur de **[/chat](ref:chat)** et de **[/tic-tac-toe](ref:tic-tac-toe)**, `50` appels par `10` secondes pour un nom d'utilisateur, n'en font pas partie et restent ce qu'elles étaient.",
                            },
                            {
                                en: "**Burst refusal**: the `429` `Too many requests, please slow down.` now sends the exact wait in `Retry-After`, from `1` to `10` seconds instead of always `10`, and the three `X-RateLimit-Limit`, `X-RateLimit-Remaining` and `X-RateLimit-Reset` headers of your hourly quota. The refused request is not counted in that quota. See **[Authentication](ref:authentication#rate-limit-headers)**.",
                                fr: "**Refus de burst** : le `429` `Too many requests, please slow down.` envoie désormais l'attente exacte dans `Retry-After`, de `1` à `10` secondes au lieu de toujours `10`, et les trois en-têtes `X-RateLimit-Limit`, `X-RateLimit-Remaining` et `X-RateLimit-Reset` de votre quota horaire. La requête refusée n'est pas comptée dans ce quota. Voir **[Authentification](ref:authentication#rate-limit-headers)**.",
                            },
                            {
                                en: "**Codes**: in `v6`, each refusal of the limiter has its own `code`: `invalid_token` for the `401`, then `rate_limit_burst`, `rate_limit_hourly`, `rate_limit_global` and `rate_limit_network` for the `429`.",
                                fr: "**Codes** : en `v6`, chaque refus du limiteur a son propre `code` : `invalid_token` pour le `401`, puis `rate_limit_burst`, `rate_limit_hourly`, `rate_limit_global` et `rate_limit_network` pour les `429`.",
                            },
                            {
                                en: "**Strict variables**: `DEFAULT_LIMIT`, `ADVANCED_LIMIT`, `PRO_LIMIT`, `BUSINESS_LIMIT`, `GLOBAL_LIMIT` and the four `_BURST` variables must be made of digits only once trimmed. A value such as `2k` or `1.5e3` now stops the instance instead of being read as `2` or `1`. An unset, empty or blank variable still gives its default, and `PORT` is read as before.",
                                fr: "**Variables strictes** : `DEFAULT_LIMIT`, `ADVANCED_LIMIT`, `PRO_LIMIT`, `BUSINESS_LIMIT`, `GLOBAL_LIMIT` et les quatre variables `_BURST` ne doivent contenir que des chiffres une fois les espaces retirés. Une valeur comme `2k` ou `1.5e3` arrête désormais l'instance au lieu d'être lue comme `2` ou `1`. Une variable absente, vide ou blanche donne toujours sa valeur par défaut, et `PORT` est lu comme avant.",
                            },
                            {
                                en: "**Startup check**: every plan is checked when the instance starts. A limit must be an integer from `1` to `2251799813685247`, a burst an integer of `1` or more and `GLOBAL_LIMIT` a safe integer. Otherwise the instance stops and names the variable, for example `PRO_BURST must be an integer of 1 or more, got 0.`. See **[Instance](ref:instance)**.",
                                fr: "**Contrôle au démarrage** : chaque offre est vérifiée au démarrage de l'instance. Une limite doit être un entier de `1` à `2251799813685247`, un burst un entier de `1` ou plus et `GLOBAL_LIMIT` un entier sûr. Sinon l'instance s'arrête et nomme la variable, par exemple `PRO_BURST must be an integer of 1 or more, got 0.`. Voir **[Instance](ref:instance)**.",
                            },
                        ],
                    },
                ],
            },
            {
                id: "headers",
                level: 3,
                title: { en: "Headers", fr: "En-têtes" },
                blocks: [
                    {
                        type: "list",
                        items: [
                            {
                                en: "**`X-Robots-Tag: noindex`** is sent on every answer, errors, `/robots.txt` and `/favicon.ico` included. It asks the search engines that honor it not to index the answers of the API. It is a request to crawlers, not an access control, and it changes no status, body, quota or CORS behaviour for callers.",
                                fr: "**`X-Robots-Tag: noindex`** est envoyé sur chaque réponse, erreurs, `/robots.txt` et `/favicon.ico` compris. Il demande aux moteurs de recherche qui le respectent de ne pas indexer les réponses de l'API. C'est une demande faite aux robots, pas un contrôle d'accès, et il ne change ni statut, ni corps, ni quota, ni comportement CORS pour les appelants.",
                            },
                            {
                                en: "**`X-Powered-By`** is no longer sent.",
                                fr: "**`X-Powered-By`** n'est plus envoyé.",
                            },
                            {
                                en: "**`Allow`**: a `GET` on an endpoint that only accepts `POST` answers `405` with `Allow: POST, OPTIONS`.",
                                fr: "**`Allow`** : un `GET` sur un endpoint qui n'accepte que `POST` répond `405` avec `Allow: POST, OPTIONS`.",
                            },
                            {
                                en: "**`WWW-Authenticate`**: the `401` `Invalid token.` of a bearer token that is not known now sends `WWW-Authenticate: Bearer`. `/logs` does not, because its token travels in `X-Logs-Token`, not in `Authorization`.",
                                fr: "**`WWW-Authenticate`** : le `401` `Invalid token.` d'un jeton bearer inconnu envoie désormais `WWW-Authenticate: Bearer`. `/logs` ne l'envoie pas, car son jeton passe par `X-Logs-Token` et non par `Authorization`.",
                            },
                            {
                                en: "**CORS**: `Access-Control-Expose-Headers` now also lists `Allow` and `WWW-Authenticate`, after `X-Captcha-Text`, `X-Captcha-Token`, `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` and `Retry-After`, so that scripts running in a browser can read them.",
                                fr: "**CORS** : `Access-Control-Expose-Headers` liste désormais aussi `Allow` et `WWW-Authenticate`, après `X-Captcha-Text`, `X-Captcha-Token`, `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` et `Retry-After`, pour que les scripts exécutés dans un navigateur puissent les lire.",
                            },
                            {
                                en: "These headers are sent on `v4`, `v5` and `v6` alike. Only the `code` of the error body is specific to `v6`.",
                                fr: "Ces en-têtes sont envoyés sur la `v4`, la `v5` et la `v6`. Seul le `code` du corps d'erreur est propre à la `v6`.",
                            },
                        ],
                    },
                ],
            },
            {
                id: "server",
                level: 3,
                title: { en: "Server", fr: "Serveur" },
                blocks: [
                    {
                        type: "list",
                        items: [
                            {
                                en: "**`GET /favicon.ico`** answers an empty `204` with `Cache-Control: public, max-age=86400`. It is answered before the rate limiter, so it costs no quota and carries no `X-RateLimit-*` header.",
                                fr: "**`GET /favicon.ico`** répond un `204` vide avec `Cache-Control: public, max-age=86400`. Il est servi avant le limiteur de débit : il ne coûte aucun quota et ne porte aucun en-tête `X-RateLimit-*`.",
                            },
                            {
                                en: "**Request log**: the `platform` of an entry, taken from `Sec-CH-UA-Platform`, keeps at most `64` characters, once its quotes are removed. See **[Instance](ref:instance)**.",
                                fr: "**Journal des requêtes** : la `platform` d'une entrée, tirée de `Sec-CH-UA-Platform`, garde au plus `64` caractères, une fois ses guillemets retirés. Voir **[Instance](ref:instance)**.",
                            },
                            {
                                en: "**Inherited names**: a version such as `constructor` now answers `404` with `Invalid API version (constructor).`, like any other version that does not exist.",
                                fr: "**Noms hérités** : une version comme `constructor` répond désormais `404` avec `Invalid API version (constructor).`, comme toute autre version qui n'existe pas.",
                            },
                        ],
                    },
                ],
            },
            {
                id: "manifest",
                level: 3,
                title: { en: "Manifest", fr: "Manifest" },
                blocks: [
                    {
                        type: "list",
                        items: [
                            {
                                en: "The **[manifest](ref:manifest)** export now lists **43 entries** for **42 endpoints**: `contrast` is declared, in the `images` category, from `v6`, with `fg` and `bg` as required parameters.",
                                fr: "L'export **[manifest](ref:manifest)** compte désormais **43 entrées** pour **42 endpoints** : `contrast` y est déclaré, dans la catégorie `images`, à partir de la `v6`, avec `fg` et `bg` comme paramètres obligatoires.",
                            },
                            {
                                en: "`method` of `algorithms`, `operation` of `matrix` and `type` of `validate` are now declared `required`, with their `missing` text. That text is also the one sent for an unknown value, with the code `invalid_parameter`. The manifest stays *experimental*.",
                                fr: "`method` de `algorithms`, `operation` de `matrix` et `type` de `validate` sont désormais déclarés `required`, avec leur texte `missing`. Ce texte est aussi celui renvoyé pour une valeur inconnue, avec le code `invalid_parameter`. Le manifest reste *expérimental*.",
                            },
                        ],
                    },
                ],
            },
            {
                id: "docker",
                level: 3,
                title: { en: "Docker", fr: "Docker" },
                blocks: [
                    {
                        type: "list",
                        items: [
                            {
                                en: "**The `edge` tag is gone**: the image `ghcr.io/moxondev/api` is now published for releases only, no longer on every change of the default branch. Its tags are `6.5.0`, `6.5` and `6`, which follow the releases, and `latest`. See **[Instance](ref:instance)**.",
                                fr: "**Le tag `edge` disparaît** : l'image `ghcr.io/moxondev/api` n'est plus publiée que pour les versions, et plus à chaque changement de la branche par défaut. Ses tags sont `6.5.0`, `6.5` et `6`, qui suivent les versions, et `latest`. Voir **[Instance](ref:instance)**.",
                            },
                        ],
                    },
                ],
            },
            {
                id: "package",
                level: 3,
                title: { en: "Package", fr: "Paquet" },
                blocks: [
                    {
                        type: "list",
                        items: [
                            {
                                en: "New **`contrast`** export, available from `@moxon/api/v6` and from the package root, which resolves to it: it takes two colors and returns the same object as the HTTP answer. It throws an `Error` with `Invalid HEX color (use #RRGGBB)` for an invalid color. `@moxon/api/v4` and `@moxon/api/v5` do not export it.",
                                fr: "Nouvel export **`contrast`**, disponible depuis `@moxon/api/v6` et depuis la racine du paquet, qui y mène : il prend deux couleurs et renvoie le même objet que la réponse HTTP. Il lève une `Error` avec `Invalid HEX color (use #RRGGBB)` pour une couleur invalide. `@moxon/api/v4` et `@moxon/api/v5` ne l'exportent pas.",
                            },
                            {
                                en: "`@moxon/limiter` `1.1.0` is a new dependency: it counts the requests of the rate limiter. `@20syldev/logger.ts` goes to `1.1.0`.",
                                fr: "`@moxon/limiter` `1.1.0` est une nouvelle dépendance : elle compte les requêtes du limiteur de débit. `@20syldev/logger.ts` passe en `1.1.0`.",
                            },
                        ],
                    },
                ],
            },
            {
                id: "documentation",
                level: 2,
                title: { en: "Documentation", fr: "Documentation" },
                blocks: [
                    {
                        type: "list",
                        items: [
                            {
                                en: "The new **[Contrast](ref:contrast)** page documents the parameters, the levels it tests, the fields of the answer and every error message, with a Try panel.",
                                fr: "La nouvelle page **[Contraste](ref:contrast)** documente les paramètres, les niveaux testés, les champs de la réponse et chaque message d'erreur, avec un panneau Try.",
                            },
                            {
                                en: "The **[Getting Started](ref:index#error-handling)** page: Error Handling gets the table of the `15` error codes, the status titles and the headers every answer may carry, and the list of `429` messages in Rate Limiting is corrected.",
                                fr: "La page **[Commencer](ref:index#error-handling)** : Gestion des erreurs reçoit la table des `15` codes d'erreur, les titres des statuts et les en-têtes que peut porter une réponse, et la liste des messages `429` de Limitation de débit est corrigée.",
                            },
                            {
                                en: "The **[Authentication](ref:authentication)** page describes the `Bearer` challenge of the `401`, the burst `429` and where the quota headers are sent.",
                                fr: "La page **[Authentification](ref:authentication)** décrit le challenge `Bearer` du `401`, le `429` de burst et les réponses qui portent les en-têtes de quota.",
                            },
                            {
                                en: "The **[Instance](ref:instance)** page states the rules of the limit and burst variables and the startup check, the cut of the `platform` and the Docker tags.",
                                fr: "La page **[Instance](ref:instance)** énonce les règles des variables de limite et de burst et le contrôle au démarrage, la coupe de la `platform` et les tags Docker.",
                            },
                            {
                                en: "The **[Manifest](ref:manifest)** page counts `43` entries for `42` endpoints, lists `contrast` in Images and says which option parameters are required.",
                                fr: "La page **[Manifest](ref:manifest)** compte `43` entrées pour `42` endpoints, liste `contrast` dans Images et indique quels paramètres d'option sont obligatoires.",
                            },
                            {
                                en: "The **[API Information](ref:infos)** page announces `58` endpoints.",
                                fr: "La page **[Informations sur l'API](ref:infos)** annonce `58` endpoints.",
                            },
                            {
                                en: "The errors tables of **[Algorithms](ref:algorithms)**, **[Matrix](ref:matrix)** and **[Validate](ref:validate)** now tell an absent option from an unknown one.",
                                fr: "Les tableaux d'erreurs d'**[Algorithmes](ref:algorithms)**, de **[Matrix](ref:matrix)** et de **[Validation](ref:validate)** distinguent désormais une option absente d'une option inconnue.",
                            },
                            {
                                en: "The errors tables of **[Chat Clear](ref:chat/clear)** and **[Private Chat](ref:chat/private)** now give the exact message of the per-user limit, `Rate limit exceeded. Try again in X seconds.`.",
                                fr: "Les tableaux d'erreurs de **[Chat Effacer](ref:chat/clear)** et du **[Chat Privé](ref:chat/private)** donnent désormais le message exact de la limite par utilisateur, `Rate limit exceeded. Try again in X seconds.`.",
                            },
                            {
                                en: "The errors table of **[Matrix](ref:matrix)** gives the exact messages of the API, including those of `scalar` and `identity`.",
                                fr: "Le tableau d'erreurs de **[Matrix](ref:matrix)** donne les messages exacts de l'API, dont ceux de `scalar` et d'`identity`.",
                            },
                            {
                                en: "The **[Color Generation](ref:color)** and **[Palette](ref:palette)** pages link to **[Contrast](ref:contrast)**.",
                                fr: "Les pages **[Génération de couleur](ref:color)** et **[Palette](ref:palette)** renvoient vers **[Contraste](ref:contrast)**.",
                            },
                            {
                                en: "The catalogue now lists `51` endpoints, `9` of them in Images.",
                                fr: "Le catalogue compte désormais `51` endpoints, dont `9` dans Images.",
                            },
                        ],
                    },
                ],
            },
        ],
    },
    "6.4.0": {
        version: "v6",
        id: "changelog/6.4.0",
        kind: "release",
        title: { en: "6.4.0", fr: "6.4.0" },
        updated: "2026-11-17",
        release: {
            version: "6.4.0",
            url: "https://github.com/moxondev/api/releases/tag/6.4.0",
            summary: {
                en: "Public Docker image, 41 endpoints declared in the manifest, stricter text for `/badge`.",
                fr: "Image Docker publique, 41 endpoints déclarés dans le manifest, texte de `/badge` plus strict.",
            },
        },
        sections: [
            { id: "", blocks: [] },
            {
                id: "api",
                level: 2,
                title: { en: "API", fr: "API" },
                blocks: [],
            },
            {
                id: "contracts",
                level: 3,
                title: { en: "Contracts and manifest", fr: "Contrats et manifest" },
                blocks: [
                    {
                        type: "list",
                        items: [
                            {
                                en: "**41 endpoints are now declared as contracts**: the route, the check of the parameters and the description used by the documentation come from one declaration, so they cannot drift apart. Nothing changes in what they answer: `v4`, `v5` and `v6` behave as in 6.3.0, with the same statuses, the same messages and the same order of checks, apart from the text of a badge (see below).",
                                fr: "**41 endpoints sont désormais déclarés comme des contrats** : la route, la vérification des paramètres et la description qu'utilise la documentation viennent d'une seule déclaration, si bien qu'elles ne peuvent plus diverger. Rien ne change dans leurs réponses : la `v4`, la `v5` et la `v6` se comportent comme en 6.3.0, avec les mêmes statuts, les mêmes messages et le même ordre de vérifications, hormis le texte d'un badge (voir plus bas).",
                            },
                            {
                                en: "The **[manifest](ref:manifest)** export now lists **42 entries**: the 41 endpoints, with `levenshtein` appearing twice (a `GET` until `v5`, a `POST` from `v6`). Each entry has its `name`, `method`, `path`, `category`, the first (`since`) and last (`until`) version that serves it, its `params` with their `type`, fixed `options` and `default`, and a request `example`. A parameter is marked `required` only when a request without it is refused before the endpoint runs, so the manifest declares fewer required parameters than the endpoints really have.",
                                fr: "L'export **[manifest](ref:manifest)** compte désormais **42 entrées** : les 41 endpoints, `levenshtein` y figurant deux fois (un `GET` jusqu'à la `v5`, un `POST` depuis la `v6`). Chaque entrée a son `name`, sa `method`, son `path`, sa `category`, la première (`since`) et la dernière (`until`) version qui la sert, ses `params` avec leur `type`, leurs `options` fixes et leur `default`, et un `example` de requête. Un paramètre n'est marqué `required` que lorsqu'une requête sans lui est refusée avant l'exécution de l'endpoint : le manifest déclare donc moins de paramètres obligatoires que les endpoints n'en ont réellement.",
                            },
                            {
                                en: "The manifest stays *experimental*: the endpoints that answer an image, keep a state (chat, tic-tac-toe, the verification of captcha and proof of work) or describe the API itself are not declared yet, and its shape may still change in a minor release.",
                                fr: "Le manifest reste *expérimental* : les endpoints qui répondent une image, gardent un état (chat, tic-tac-toe, vérification des captchas et des preuves de travail) ou décrivent l'API elle-même ne sont pas encore déclarés, et sa forme peut encore changer dans une version mineure.",
                            },
                        ],
                    },
                ],
            },
            {
                id: "docker",
                level: 3,
                title: { en: "Docker", fr: "Docker" },
                blocks: [
                    {
                        type: "list",
                        items: [
                            {
                                en: "**A public Docker image**, `ghcr.io/moxondev/api`, for `linux/amd64` and `linux/arm64`. Its tags are `6.4.0`, `6.4` and `6`, which follow the releases, and `latest`, the most recent stable one. It listens on port `3000`, and `docker run -d -p 3000:3000 ghcr.io/moxondev/api:latest` is enough to start it. See **[Instance](ref:instance)**.",
                                fr: "**Une image Docker publique**, `ghcr.io/moxondev/api`, pour `linux/amd64` et `linux/arm64`. Ses tags sont `6.4.0`, `6.4` et `6`, qui suivent les versions, et `latest`, la plus récente version stable. Elle écoute sur le port `3000`, et `docker run -d -p 3000:3000 ghcr.io/moxondev/api:latest` suffit pour la démarrer. Voir **[Instance](ref:instance)**.",
                            },
                            {
                                en: "It reads the same environment variables as the Node server (`PORT`, `CHALLENGE_SECRET`, `TRUSTED_PROXIES`, `DOCS_URL`, the rate limits and the rest), given with `-e` or from a file with `--env-file`.",
                                fr: "Elle lit les mêmes variables d'environnement que le serveur Node (`PORT`, `CHALLENGE_SECRET`, `TRUSTED_PROXIES`, `DOCS_URL`, les limites de débit et le reste), passées avec `-e` ou depuis un fichier avec `--env-file`.",
                            },
                            {
                                en: "It is made for a locked-down host: the image runs as the unprivileged `node` user and writes nothing to disk, so it also starts with `--read-only --tmpfs /tmp`. It reports itself `healthy` once `GET /` answers, and it stops at once on `SIGTERM` instead of waiting to be killed.",
                                fr: "Elle est faite pour un hôte verrouillé : l'image tourne sous l'utilisateur `node`, sans privilèges, et n'écrit rien sur le disque, si bien qu'elle démarre aussi avec `--read-only --tmpfs /tmp`. Elle se déclare `healthy` dès que `GET /` répond, et elle s'arrête aussitôt sur `SIGTERM` au lieu d'attendre d'être tuée.",
                            },
                            {
                                en: "Behind a reverse proxy, set `TRUSTED_PROXIES`: otherwise the server sees the address of the proxy or of the Docker network instead of the caller's, and the rate limits count the wrong clients.",
                                fr: "Derrière un reverse proxy, définissez `TRUSTED_PROXIES` : sinon le serveur voit l'adresse du proxy ou du réseau Docker au lieu de celle de l'appelant, et les limites de débit comptent les mauvais clients.",
                            },
                        ],
                    },
                ],
            },
            {
                id: "badge",
                level: 3,
                title: { en: "Badge", fr: "Badge" },
                blocks: [
                    {
                        type: "list",
                        items: [
                            {
                                en: "**[GET /badge](ref:badge)** now refuses invisible characters in `label` and `message`: a soft hyphen, a word joiner, a bidirectional mark, a Hangul or Braille filler, a tag character, a lone surrogate and other format characters. A text made only of spaces, combining marks or variation selectors is refused too. They answer the same `400` as the control characters before them: `Label cannot contain control or invisible characters` (`Message cannot contain control or invisible characters` for `message`).",
                                fr: "**[GET /badge](ref:badge)** refuse désormais les caractères invisibles dans `label` et `message` : un trait d'union conditionnel, un word joiner, une marque bidirectionnelle, un remplisseur Hangul ou Braille, un caractère de tag, un surrogate isolé et d'autres caractères de format. Un texte fait uniquement d'espaces, de marques combinantes ou de sélecteurs de variation est refusé aussi. Tous répondent le même `400` que les caractères de contrôle avant eux : `Label cannot contain control or invisible characters` (`Message cannot contain control or invisible characters` pour `message`).",
                            },
                            {
                                en: "Still accepted: an emoji with its variation selector, accents, no-break spaces and the ideographic space around a visible text.",
                                fr: "Restent acceptés : un emoji avec son sélecteur de variation, les accents, les espaces insécables et l'espace idéographique autour d'un texte visible.",
                            },
                        ],
                    },
                ],
            },
            {
                id: "package",
                level: 3,
                title: { en: "Package", fr: "Paquet" },
                blocks: [
                    {
                        type: "list",
                        items: [
                            {
                                en: "`canvas` goes to `3.2.3`, whose release carries a prebuilt binary for `linux-arm64`: it is what makes the `arm64` image possible. Nothing changes for the library.",
                                fr: "`canvas` passe en `3.2.3`, dont la version embarque un binaire précompilé pour `linux-arm64` : c'est ce qui rend l'image `arm64` possible. Rien ne change pour la bibliothèque.",
                            },
                            {
                                en: "A vulnerable `minimatch` pulled in by the development dependencies is replaced by a patched release. It only concerned the development tools: it was never installed with `@moxon/api`.",
                                fr: "Un `minimatch` vulnérable, tiré par les dépendances de développement, est remplacé par une version corrigée. Cela ne concernait que les outils de développement : il n'était jamais installé avec `@moxon/api`.",
                            },
                            {
                                en: "The npm description and the README of the package now announce **50+ endpoints**.",
                                fr: "La description npm et le README du paquet annoncent désormais **50+ endpoints**.",
                            },
                        ],
                    },
                ],
            },
            {
                id: "documentation",
                level: 2,
                title: { en: "Documentation", fr: "Documentation" },
                blocks: [
                    {
                        type: "list",
                        items: [
                            {
                                en: "The **[Manifest](ref:manifest)** page now describes the `42` entries: the fields of an entry and of a parameter, and the rule that `required` is set only when a request without the parameter is refused before the endpoint runs. It states which endpoints are not declared yet.",
                                fr: "La page **[Manifest](ref:manifest)** décrit désormais les `42` entrées : les champs d'une entrée et d'un paramètre, et la règle selon laquelle `required` n'est posé que lorsqu'une requête sans le paramètre est refusée avant l'exécution de l'endpoint. Elle indique quels endpoints ne sont pas encore déclarés.",
                            },
                            {
                                en: "The **[Instance](ref:instance)** page has a new Docker section: the image, its tags, the port, the environment variables, the read-only start, the health check and `TRUSTED_PROXIES` behind a proxy.",
                                fr: "La page **[Instance](ref:instance)** a une nouvelle section Docker : l'image, ses tags, le port, les variables d'environnement, le démarrage en lecture seule, le contrôle de santé et `TRUSTED_PROXIES` derrière un proxy.",
                            },
                            {
                                en: "The **[Badge](ref:badge)** page lists the invisible characters that `label` and `message` refuse, and the error they answer.",
                                fr: "La page **[Badge](ref:badge)** liste les caractères invisibles que `label` et `message` refusent, et l'erreur qu'ils renvoient.",
                            },
                        ],
                    },
                ],
            },
        ],
    },
    "6.3.0": {
        version: "v6",
        id: "changelog/6.3.0",
        kind: "release",
        title: { en: "6.3.0", fr: "6.3.0" },
        updated: "2026-11-15",
        release: {
            version: "6.3.0",
            url: "https://github.com/moxondev/api/releases/tag/6.3.0",
            summary: {
                en: "New `/badge` endpoint: a standalone SVG badge, in `v6`.",
                fr: "Nouvel endpoint `/badge` : un badge SVG autonome, en `v6`.",
            },
        },
        sections: [
            { id: "", blocks: [] },
            {
                id: "api",
                level: 2,
                title: { en: "API", fr: "API" },
                blocks: [],
            },
            {
                id: "endpoints",
                level: 3,
                title: { en: "Endpoints", fr: "Endpoints" },
                blocks: [
                    {
                        type: "list",
                        items: [
                            {
                                en: "New **[GET /badge](ref:badge)** in `v6`: it draws a standalone SVG badge, a pill that works in a plain `<img>`. Only `label` is required. `start` and `end` give a gradient, `ink` the color of the text and of the icons and `border` an outline. `icon` and `trail` take the name of one of `106` bundled icons (`105` from Lucide, plus `discord`). `message` adds a second part, in the manner of shields.io, with its own `messageStart`, `messageEnd` and `messageInk`. `size` goes from `xs` to `lg` (`16` to `28` px), `radius`, `angle` and `lift` shape the badge, and `font` and `weight` set the text.",
                                fr: "Nouveau **[GET /badge](ref:badge)** en `v6` : il dessine un badge SVG autonome, une pilule qui fonctionne dans un simple `<img>`. Seul `label` est obligatoire. `start` et `end` donnent un dégradé, `ink` la couleur du texte et des icônes et `border` un contour. `icon` et `trail` prennent le nom de l'une des `106` icônes embarquées (`105` de Lucide, plus `discord`). `message` ajoute une seconde partie, à la manière de shields.io, avec ses propres `messageStart`, `messageEnd` et `messageInk`. `size` va de `xs` à `lg` (`16` à `28` px), `radius`, `angle` et `lift` donnent sa forme au badge, et `font` et `weight` règlent le texte.",
                            },
                            {
                                en: "The texts are bounded and checked: `label` and `message` hold `64` characters at most and refuse control, zero-width and bidirectional formatting characters, and `lift`, `radius` and `angle` take a plain decimal with at most two decimals. Any invalid value is refused with a `400` and a message that names it. The image is sent with `Cache-Control: public, max-age=86400` and `Content-Security-Policy: default-src 'none'`.",
                                fr: "Les textes sont bornés et contrôlés : `label` et `message` font `64` caractères au plus et refusent les caractères de contrôle, de largeur nulle et de formatage bidirectionnel, et `lift`, `radius` et `angle` prennent un décimal simple avec au plus deux décimales. Toute valeur invalide est refusée avec un `400` et un message qui la nomme. L'image est envoyée avec `Cache-Control: public, max-age=86400` et `Content-Security-Policy: default-src 'none'`.",
                            },
                            {
                                en: "Nothing else changes: `v4` and `v5` do not have `/badge` and answer `404` with `Endpoint not available in v4.` or `Endpoint not available in v5.`, and no other endpoint is touched.",
                                fr: "Rien d'autre ne change : la `v4` et la `v5` n'ont pas `/badge` et répondent `404` avec `Endpoint not available in v4.` ou `Endpoint not available in v5.`, et aucun autre endpoint n'est touché.",
                            },
                        ],
                    },
                ],
            },
            {
                id: "package",
                level: 3,
                title: { en: "Package", fr: "Paquet" },
                blocks: [
                    {
                        type: "list",
                        items: [
                            {
                                en: "New **`badge`** export, available from `@moxon/api/v6` and from the package root, which resolves to it: it takes the options of the query string, with `lift`, `radius` and `angle` as numbers, and returns `{ contentType, body }`, `body` being the SVG. It throws an `Error` with the message of the HTTP `400`. `@moxon/api/v4` and `@moxon/api/v5` do not export it.",
                                fr: "Nouvel export **`badge`**, disponible depuis `@moxon/api/v6` et depuis la racine du paquet, qui y mène : il prend les options de la chaîne de requête, avec `lift`, `radius` et `angle` sous forme de nombres, et renvoie `{ contentType, body }`, `body` étant le SVG. Il lève une `Error` avec le message du `400` HTTP. `@moxon/api/v4` et `@moxon/api/v5` ne l'exportent pas.",
                            },
                            {
                                en: "The icons come from Lucide, whose ISC licence and the MIT licence of the portions derived from Feather are kept in the source code.",
                                fr: "Les icônes viennent de Lucide, dont la licence ISC et la licence MIT des portions dérivées de Feather sont conservées dans le code source.",
                            },
                        ],
                    },
                ],
            },
            {
                id: "documentation",
                level: 2,
                title: { en: "Documentation", fr: "Documentation" },
                blocks: [
                    {
                        type: "list",
                        items: [
                            {
                                en: "The new **[Badge](ref:badge)** page documents the parameters in three tables (text and icons, colors, shape and font), the bundled icons by family, the two-part badge, the response and its headers, the use from Node.js and every error message, with a Try panel that shows the badge it draws.",
                                fr: "La nouvelle page **[Badge](ref:badge)** documente les paramètres en trois tableaux (texte et icônes, couleurs, forme et police), les icônes embarquées par famille, le badge en deux parties, la réponse et ses en-têtes, l'usage depuis Node.js et chaque message d'erreur, avec un panneau Try qui montre le badge dessiné.",
                            },
                            {
                                en: "The catalogue now lists `50` endpoints, `8` of them in Images.",
                                fr: "Le catalogue compte désormais `50` endpoints, dont `8` dans Images.",
                            },
                        ],
                    },
                ],
            },
        ],
    },
    "6.2.0": {
        version: "v6",
        id: "changelog/6.2.0",
        kind: "release",
        title: { en: "6.2.0", fr: "6.2.0" },
        updated: "2026-11-14",
        release: {
            version: "6.2.0",
            url: "https://github.com/moxondev/api/releases/tag/6.2.0",
            summary: {
                en: "Security release: abusive inputs are bounded on every version, `/cron` dates fixed in some timezones.",
                fr: "Version de sécurité : les entrées abusives sont bornées sur toutes les versions, dates de `/cron` corrigées dans certains fuseaux.",
            },
        },
        sections: [
            { id: "", blocks: [] },
            {
                id: "api",
                level: 2,
                title: { en: "API", fr: "API" },
                blocks: [],
            },
            {
                id: "security",
                level: 3,
                title: { en: "Security", fr: "Sécurité" },
                blocks: [
                    {
                        type: "list",
                        items: [
                            {
                                en: "This is a **security release**: the issues found by an audit of the whole API are fixed, endpoint by endpoint. No endpoint is added or removed. A legitimate request gets exactly the same response as before; only abusive inputs are now refused, with the usual `400` error, or bounded. Two changes are visible: **[/cron](ref:cron)** on `v5` and `v6`, whose dates were wrong in some timezones (missing or repeated dates east of UTC, and a schedule at local midnight skipped right after a daylight-saving change) and are now correct, and **[/chat](ref:chat)**, which now keeps only the last `200` messages of a room.",
                                fr: "C'est une **version de sécurité** : les problèmes relevés par un audit de toute l'API sont corrigés, endpoint par endpoint. Aucun endpoint n'est ajouté ni retiré. Une requête légitime obtient exactement la même réponse qu'avant ; seules les entrées abusives sont désormais refusées, avec l'erreur `400` habituelle, ou bornées. Deux changements sont visibles : **[/cron](ref:cron)** en `v5` et `v6`, dont les dates étaient fausses dans certains fuseaux (dates manquantes ou répétées à l'est de UTC, et minuit local sauté juste après un changement d'heure) et sont maintenant correctes, et **[/chat](ref:chat)**, qui ne garde plus que les `200` derniers messages d'un salon.",
                            },
                            {
                                en: "Exceptionally, **`v4` and `v5` receive these fixes too**, although they are otherwise frozen: the same limits and refusals apply to every version that has the endpoint, and `v6` follows `v5`. Each item below says which versions it concerns, and the page of each endpoint gives the exact limits and error messages.",
                                fr: "Exceptionnellement, **`v4` et `v5` reçoivent aussi ces correctifs**, alors qu'elles sont figées par ailleurs : les mêmes limites et les mêmes refus s'appliquent à chaque version qui possède l'endpoint, et `v6` suit `v5`. Chaque point ci-dessous précise les versions concernées, et la page de chaque endpoint donne les limites et les messages d'erreur exacts.",
                            },
                        ],
                    },
                ],
            },
            {
                id: "endpoints",
                level: 3,
                title: { en: "Endpoints", fr: "Endpoints" },
                blocks: [
                    {
                        type: "list",
                        items: [
                            {
                                en: "**[/captcha](ref:captcha)** (`v4`, `v5` and `v6`): the `text` parameter is capped at `32` characters. On `v5` and `v6`, the signed token of a challenge can no longer be forged or exchanged for a token of another kind: a **[/pow](ref:pow)** token no longer verifies as a captcha token, nor the reverse. A token is burnt after `5` wrong answers and then answers `used`. **[POST /captcha](ref:captcha/verify)** also accepts an optional `minLength`: a right answer to a captcha generated shorter than that is refused with the reason `weak`. Without `minLength`, nothing changes.",
                                fr: "**[/captcha](ref:captcha)** (`v4`, `v5` et `v6`) : le paramètre `text` est limité à `32` caractères. En `v5` et `v6`, le jeton signé d'un challenge ne peut plus être forgé ni échangé contre un jeton d'un autre type : un jeton **[/pow](ref:pow)** n'est plus accepté comme jeton de captcha, ni l'inverse. Un jeton est brûlé après `5` mauvaises réponses et répond ensuite `used`. **[POST /captcha](ref:captcha/verify)** accepte aussi un `minLength` facultatif : une bonne réponse à un captcha généré plus court est refusée avec le motif `weak`. Sans `minLength`, rien ne change.",
                            },
                            {
                                en: "**[/barcode](ref:barcode)** (`v4`, `v5` and `v6`): the `data` of the variable-length formats, `code128` and `code39`, is capped at `128` characters (`Data cannot exceed 128 characters`). The fixed-length formats `ean13`, `ean8` and `upca` are not concerned.",
                                fr: "**[/barcode](ref:barcode)** (`v4`, `v5` et `v6`) : les `data` des formats à longueur variable, `code128` et `code39`, sont limitées à `128` caractères (`Data cannot exceed 128 characters`). Les formats à longueur fixe `ean13`, `ean8` et `upca` ne sont pas concernés.",
                            },
                            {
                                en: "**[/regex](ref:regex)** (`v4`, `v5` and `v6`): the evaluation of a pattern is interrupted after `25` ms and answers `400` with `Pattern took too long to evaluate`, so a catastrophic pattern can no longer block the server. A `pattern` or `text` key repeated in the query is refused like a missing one. A pattern that finishes in time returns the same matches as before.",
                                fr: "**[/regex](ref:regex)** (`v4`, `v5` et `v6`) : l'évaluation d'un motif est interrompue après `25` ms et répond `400` avec `Pattern took too long to evaluate` : un motif catastrophique ne peut plus bloquer le serveur. Une clé `pattern` ou `text` répétée dans la requête est refusée comme une clé absente. Un motif qui se termine à temps renvoie les mêmes correspondances qu'avant.",
                            },
                            {
                                en: "**[/cron](ref:cron)**: on `v5` and `v6`, dates were missing or repeated in timezones east of UTC, and a schedule at local midnight could be skipped right after a daylight-saving change; the results are now correct. `v4` keeps its previous results. On all three versions, a cron expression that can never match, such as `0 0 31 2 *`, ends at once with an empty list instead of running until its limit, and a search is bounded in time (`250` ms on `v5` and `v6`, `1` s on `v4`): the dates found until then are returned.",
                                fr: "**[/cron](ref:cron)** : en `v5` et `v6`, des dates manquaient ou se répétaient dans les fuseaux à l'est de UTC, et un horaire à minuit local pouvait être sauté juste après un changement d'heure ; les résultats sont maintenant corrects. La `v4` garde ses résultats précédents. Sur les trois versions, une expression cron qui ne peut jamais aboutir, comme `0 0 31 2 *`, se termine aussitôt avec une liste vide au lieu de tourner jusqu'à sa limite, et une recherche est bornée dans le temps (`250` ms en `v5` et `v6`, `1` s en `v4`) : les dates trouvées jusque-là sont renvoyées.",
                            },
                            {
                                en: "**[/chat](ref:chat)** and **[/tic-tac-toe](ref:tic-tac-toe)** (`v4`, `v5` and `v6`): their inputs are bounded, a username to `100` characters (`1000` for the `fetch` action of `/chat`, which is keyed by the reader's IP address), a message to `1000` and a session, game or private chat identifier to `256` (`Message cannot exceed 1000 characters`). Names such as `__proto__` or `constructor` are now ordinary values. `/chat` keeps the last `200` messages of the public room and of each private chat, allows at most `1000` private chats at a time (`Too many active private chats`), and replaces a client `timestamp` that cannot be stored as sent, an object or a text over `128` characters, with the server date.",
                                fr: "**[/chat](ref:chat)** et **[/tic-tac-toe](ref:tic-tac-toe)** (`v4`, `v5` et `v6`) : leurs entrées sont bornées, un nom d'utilisateur à `100` caractères (`1000` pour l'action `fetch` de `/chat`, qui est indexée par l'adresse IP du lecteur), un message à `1000` et un identifiant de session, de partie ou de chat privé à `256` (`Message cannot exceed 1000 characters`). Les noms comme `__proto__` ou `constructor` sont désormais des valeurs ordinaires. `/chat` garde les `200` derniers messages du salon public et de chaque chat privé, n'autorise que `1000` chats privés à la fois (`Too many active private chats`), et remplace par la date du serveur un `timestamp` du client qui ne peut pas être stocké tel quel, un objet ou un texte de plus de `128` caractères.",
                            },
                            {
                                en: "**[/qrcode](ref:qrcode)** (the `icon` parameter) and **[/hyperplanning](ref:hyperplanning)** (`v4`, `v5` and `v6`) fetch remote files through a guarded fetch: internal addresses are refused after name resolution and on every redirect, and redirects are capped at `10`. A calendar stops at `1` MB and `5000` events, an icon at `2` MB and `16` megapixels (`Icon must be under 16 megapixels`).",
                                fr: "**[/qrcode](ref:qrcode)** (le paramètre `icon`) et **[/hyperplanning](ref:hyperplanning)** (`v4`, `v5` et `v6`) récupèrent les fichiers distants via un fetch protégé : les adresses internes sont refusées après résolution du nom et à chaque redirection, et les redirections sont plafonnées à `10`. Un calendrier s'arrête à `1` Mo et `5000` événements, une icône à `2` Mo et `16` mégapixels (`Icon must be under 16 megapixels`).",
                            },
                            {
                                en: "**[POST /asymmetric](ref:asymmetric)** (`v5` and `v6`): RSA key pairs are now generated off the main thread, two at a time, so a large key no longer freezes the server for the other requests. The response is the same.",
                                fr: "**[POST /asymmetric](ref:asymmetric)** (`v5` et `v6`) : les paires de clés RSA sont désormais générées hors du thread principal, deux à la fois, si bien qu'une grande clé ne fige plus le serveur pour les autres requêtes. La réponse est la même.",
                            },
                        ],
                    },
                ],
            },
            {
                id: "server",
                level: 3,
                title: { en: "Server", fr: "Serveur" },
                blocks: [
                    {
                        type: "list",
                        items: [
                            {
                                en: "The rate limiter counts against the instance-wide limit only the requests it admits, so a client being refused can no longer use up the budget of the others. An IPv6 client is counted by its `/64` block, an IPv4-mapped IPv6 address by its IPv4 form, and each `/48` network is capped at four times the hourly quota of one client (`Too many requests from your network.`, `429`). A forwarded address that is not an IP address counts as the connecting peer.",
                                fr: "Le rate limiter ne compte dans la limite globale de l'instance que les requêtes qu'il admet : un client refusé ne peut plus épuiser le budget des autres. Un client IPv6 est compté par son bloc `/64`, une adresse IPv6 mappée en IPv4 par sa forme IPv4, et chaque réseau `/48` est plafonné à quatre fois le quota horaire d'un client (`Too many requests from your network.`, `429`). Une adresse transmise qui n'est pas une adresse IP compte comme celle du pair connecté.",
                            },
                            {
                                en: "The security headers are now sent first, so every response carries them, and request bodies, still capped at `10` kB, are parsed after the rate limiter, so malformed bodies are counted too.",
                                fr: "Les en-têtes de sécurité partent désormais en premier, si bien que toute réponse les porte, et les corps de requête, toujours plafonnés à `10` ko, sont lus après le limiteur, si bien que les corps mal formés sont comptés eux aussi.",
                            },
                            {
                                en: "When `TRUSTED_PROXIES` is unset, the server keeps assuming exactly one reverse proxy and now logs a warning at startup. That default is right behind a single proxy such as nginx or Caddy; exposed directly, callers can forge the `X-Forwarded-For` header and pick their own address, and behind several hops every caller is counted as the nearest proxy. The README explains when to set the variable.",
                                fr: "Quand `TRUSTED_PROXIES` n'est pas défini, le serveur continue de supposer exactement un reverse proxy et journalise désormais un avertissement au démarrage. Ce défaut est juste derrière un seul proxy comme nginx ou Caddy ; exposé directement, un appelant peut forger l'en-tête `X-Forwarded-For` et choisir son adresse, et derrière plusieurs sauts, tous les appelants sont comptés comme le proxy le plus proche. Le README explique quand définir la variable.",
                            },
                        ],
                    },
                ],
            },
            {
                id: "package",
                level: 3,
                title: { en: "Package", fr: "Paquet" },
                blocks: [
                    {
                        type: "list",
                        items: [
                            {
                                en: "New **`asymmetricAsync`** export, available from `@moxon/api`, `@moxon/api/v5` and `@moxon/api/v6`: it takes the same arguments and returns the same result as `asymmetric`, as a promise, and generates RSA key pairs on the thread pool, at most two at a time. `POST /asymmetric` uses it.",
                                fr: "Nouvel export **`asymmetricAsync`**, disponible depuis `@moxon/api`, `@moxon/api/v5` et `@moxon/api/v6` : il prend les mêmes arguments et renvoie le même résultat que `asymmetric`, sous forme de promesse, et génère les paires de clés RSA sur le pool de threads, deux au plus à la fois. `POST /asymmetric` l'utilise.",
                            },
                            {
                                en: "The experimental **[Manifest](ref:manifest)** export is not touched by this release: it still lists only `hash`, and describing the other endpoints as contracts is planned for a later release.",
                                fr: "L'export expérimental **[Manifest](ref:manifest)** n'est pas modifié par cette version : seul `hash` y figure toujours, et la description des autres endpoints sous forme de contrats est prévue pour une version ultérieure.",
                            },
                            {
                                en: "Dependencies are updated: `body-parser` goes to `2.4.0`, with the `qs` (`6.16.1`) and `iconv-lite` (`0.7.3`) it uses. These versions are pinned in the repository's `package-lock.json`: they protect clones and deployments done with `npm ci`.",
                                fr: "Des dépendances sont mises à jour : `body-parser` passe en `2.4.0`, avec les `qs` (`6.16.1`) et `iconv-lite` (`0.7.3`) qu'il utilise. Ces versions sont fixées dans le `package-lock.json` du dépôt : elles protègent les clones et les déploiements faits avec `npm ci`.",
                            },
                        ],
                    },
                ],
            },
            {
                id: "documentation",
                level: 2,
                title: { en: "Documentation", fr: "Documentation" },
                blocks: [
                    {
                        type: "list",
                        items: [
                            {
                                en: "The page of each endpoint touched by the release states its new limits: the parameters, the exact error messages and a note on what is bounded. **[POST /captcha](ref:captcha/verify)** documents its new `minLength` parameter. Exceptionally, the pages of `v4` and `v5` are updated too, for these limits and refusals only.",
                                fr: "La page de chaque endpoint touché par la version donne ses nouvelles limites : les paramètres, les messages d'erreur exacts et une note sur ce qui est borné. **[POST /captcha](ref:captcha/verify)** documente son nouveau paramètre `minLength`. Exceptionnellement, les pages de `v4` et de `v5` sont mises à jour aussi, pour ces limites et ces refus seulement.",
                            },
                            {
                                en: "The **[Authentication](ref:authentication#rate-limits)** page explains how requests are counted, per `/64` block and per `/48` network for IPv6, and the list of `429` errors of the **[home](ref:index#rate-limiting)** includes `Too many requests from your network.`.",
                                fr: "La page **[Authentification](ref:authentication#rate-limits)** explique comment les requêtes sont comptées, par bloc `/64` et par réseau `/48` pour l'IPv6, et la liste des erreurs `429` de l'**[accueil](ref:index#rate-limiting)** reprend `Too many requests from your network.`.",
                            },
                            {
                                en: "The **[Instance](ref:instance)** page lists `TRUSTED_PROXIES` and `GLOBAL_LIMIT` among the settings of an instance you run, with a warning on matching the proxy chain.",
                                fr: "La page **[Instance](ref:instance)** liste `TRUSTED_PROXIES` et `GLOBAL_LIMIT` parmi les réglages d'une instance que vous faites tourner, avec un avertissement sur l'alignement de la chaîne de proxys.",
                            },
                        ],
                    },
                ],
            },
        ],
    },
    "6.1.0": {
        version: "v6",
        id: "changelog/6.1.0",
        kind: "release",
        title: { en: "6.1.0", fr: "6.1.0" },
        updated: "2026-10-18",
        release: {
            version: "6.1.0",
            url: "https://github.com/moxondev/api/tree/6.1.0",
            summary: {
                en: "New `@moxon/api` name, experimental `manifest` export, security fixes.",
                fr: "Nouveau nom `@moxon/api`, export `manifest` expérimental, correctifs de sécurité.",
            },
        },
        sections: [
            { id: "", blocks: [] },
            {
                id: "api",
                level: 2,
                title: { en: "API", fr: "API" },
                blocks: [
                    {
                        type: "list",
                        items: [
                            {
                                en: "The `@20syldev/api` package becomes **`@moxon/api`**, under the `@moxon` npm organization, and the repository now lives at `moxondev/api`. The old package no longer evolves; 6.1.0 is the first stable release published under the new name. The `/v6` HTTP API is unchanged: to migrate, run `npm uninstall @20syldev/api && npm install @moxon/api`, then rename your imports — the sub-paths are identical. The details are in the **[migration guide](ref:changelog#migrating-from-20syldev-api)**.",
                                fr: "Le paquet `@20syldev/api` devient **`@moxon/api`**, sous l'organisation npm `@moxon`, et le dépôt vit désormais sur `moxondev/api`. L'ancien paquet n'évolue plus ; la 6.1.0 est la première version stable publiée sous le nouveau nom. L'API HTTP `/v6` est inchangée : pour migrer, il suffit de lancer `npm uninstall @20syldev/api && npm install @moxon/api`, puis de renommer vos imports — les sous-chemins sont identiques. Le détail se trouve dans le **[guide de migration](ref:changelog#migrating-from-20syldev-api)**.",
                            },
                            {
                                en: "New **`@moxon/api/manifest`** export, *experimental*: it exposes `manifest`, a typed `ManifestEntry[]` array that describes the endpoints as data — name, method, path, category, the first version that serves it (`since`), parameters and a request example — without the function that runs them. It is meant for tools that document or call the API. Only `hash` is listed for now, and its shape may still change in a minor version. See the **[Manifest](ref:manifest)** page.",
                                fr: "Nouvel export **`@moxon/api/manifest`**, *expérimental* : il expose `manifest`, un tableau typé `ManifestEntry[]` qui décrit les endpoints sous forme de données — nom, méthode, chemin, catégorie, première version qui le sert (`since`), paramètres et exemple de requête — sans la fonction qui les exécute. Il s'adresse aux outils qui documentent ou appellent l'API. Seul `hash` y figure pour l'instant, et sa forme peut encore évoluer dans une version mineure. Voir la page **[Manifest](ref:manifest)**.",
                            },
                            {
                                en: "**[POST /hash](ref:hash)** is the first endpoint declared as a contract: the same declaration builds its HTTP route and its manifest entry, so the two can no longer drift apart. Its behaviour does not change: same parameters, same errors, same results from `v4` to `v6`.",
                                fr: "L'endpoint **[POST /hash](ref:hash)** est le premier à être déclaré comme un contrat : la même déclaration construit sa route HTTP et son entrée du manifest, si bien que les deux ne peuvent plus diverger. Son comportement ne change pas : mêmes paramètres, mêmes erreurs, mêmes résultats de `v4` à `v6`.",
                            },
                            {
                                en: "`/favicon.ico` is no longer served by the API: the file also leaves the package, which gets about 250 kB lighter.",
                                fr: "`/favicon.ico` n'est plus servi par l'API : le fichier quitte aussi le paquet, qui s'allège d'environ 250 ko.",
                            },
                            {
                                en: "Dependencies are updated for security fixes: `proxy-addr`, used by Express (a **critical** IP spoofing flaw through an IPv4-mapped IPv6 trust subnet), and `brace-expansion`, present only in the development tooling. These versions are pinned in the repository's `package-lock.json`: they protect clones and deployments done with `npm ci`.",
                                fr: "Des dépendances sont mises à jour pour des correctifs de sécurité : `proxy-addr`, utilisé par Express (faille **critique** d'usurpation d'adresse IP via un sous-réseau de confiance IPv6 mappé en IPv4), et `brace-expansion`, présent uniquement dans l'outillage de développement. Ces versions sont fixées dans le `package-lock.json` du dépôt : elles protègent les clones et les déploiements faits avec `npm ci`.",
                            },
                        ],
                    },
                ],
            },
            {
                id: "documentation",
                level: 2,
                title: { en: "Documentation", fr: "Documentation" },
                blocks: [
                    {
                        type: "list",
                        items: [
                            {
                                en: "The documentation is now hosted on **moxon.dev**.",
                                fr: "La documentation est désormais hébergée sur **moxon.dev**.",
                            },
                            {
                                en: "New documentation site, rebuilt with Next.js: a catalog of 49 endpoints in 7 categories, a keyboard search palette with the `post:` and `get:` filters, a dark theme and a layout made for phones.",
                                fr: "Nouveau site de documentation, reconstruit avec Next.js : catalogue de 49 endpoints en 7 catégories, palette de recherche au clavier avec les filtres `post:` et `get:`, thème sombre et affichage adapté au téléphone.",
                            },
                            {
                                en: "Page addresses change: `/v6/hash` in English and `/fr/v6/hash` in French. The old addresses (`/v6/fr/hash`, `/v6/en/hash`) redirect automatically to the new ones.",
                                fr: "Les adresses des pages changent : `/v6/hash` en anglais et `/fr/v6/hash` en français. Les anciennes adresses (`/v6/fr/hash`, `/v6/en/hash`) redirigent automatiquement vers les nouvelles.",
                            },
                            {
                                en: "Heading anchors are now the same in both languages (`#response-fields`); the old French fragments are redirected.",
                                fr: "Les ancres des titres sont désormais identiques dans les deux langues (`#response-fields`) ; les anciens fragments français sont redirigés.",
                            },
                            {
                                en: "The home page example no longer calls the API on every visit.",
                                fr: "L'exemple de la page d'accueil n'appelle plus l'API à chaque visite.",
                            },
                            {
                                en: "The home page no longer shows the version cards: the version picker of the header replaces them.",
                                fr: "La page d'accueil n'affiche plus les cartes de version : le sélecteur de version de l'en-tête les remplace.",
                            },
                            {
                                en: "Added the **[Manifest](ref:manifest)** page, which presents the experimental `@moxon/api/manifest` export.",
                                fr: "Ajout de la page **[Manifest](ref:manifest)**, qui présente l'export expérimental `@moxon/api/manifest`.",
                            },
                            {
                                en: "Added an installation section to the **[Getting Started](ref:index)** page, with `npm install @moxon/api` and the package entry points.",
                                fr: "Ajout d'une section d'installation sur la page **[Commencer](ref:index)**, avec `npm install @moxon/api` et les points d'entrée du paquet.",
                            },
                            {
                                en: "Added a migration guide from `@20syldev/api` to the **[Changelog](ref:changelog)** page: the commands, the import renaming table and the note on `v1`–`v3`.",
                                fr: "Ajout d'un guide de migration depuis `@20syldev/api` sur la page **[Changelog](ref:changelog)** : les commandes, la table de renommage des imports et la note sur `v1`–`v3`.",
                            },
                            {
                                en: "Corrected the Tic-Tac-Toe documentation: `POST /tic-tac-toe` has answered `404` in v6 since 6.0.0, yet it was still presented as the game's main endpoint. The page, the sidebar and the Playground now rely on the `/tic-tac-toe/play`, `/tic-tac-toe/forfeit`, `/tic-tac-toe/fetch` and `/tic-tac-toe/list` routes. The migration table of the **[Changelog](ref:changelog)** page now also lists the move of `POST /tic-tac-toe` to `POST /tic-tac-toe/play`.",
                                fr: "Correction de la documentation du Tic-Tac-Toe : `POST /tic-tac-toe` répond `404` en v6 depuis la 6.0.0, mais figurait encore comme endpoint principal du jeu. La page, la sidebar et le Playground s'appuient désormais sur les routes `/tic-tac-toe/play`, `/tic-tac-toe/forfeit`, `/tic-tac-toe/fetch` et `/tic-tac-toe/list`. Le tableau de migration de la page **[Changelog](ref:changelog)** liste aussi le passage de `POST /tic-tac-toe` à `POST /tic-tac-toe/play`.",
                            },
                            {
                                en: "Clarified on the **[Infos](ref:infos)** page what the `endpoints` field counts: the distinct paths of the requested version, so `GET /chat` and `POST /chat` count as one.",
                                fr: "Précision sur la page **[Infos](ref:infos)** de ce que compte le champ `endpoints` : les chemins distincts de la version demandée, si bien que `GET /chat` et `POST /chat` ne comptent que pour un.",
                            },
                            {
                                en: "Added the `encoding` field to the response fields of **[POST /hash](ref:hash)**.",
                                fr: "Ajout du champ `encoding` aux champs de réponse de **[POST /hash](ref:hash)**.",
                            },
                        ],
                    },
                ],
            },
        ],
    },
    "6.0.0": {
        version: "v6",
        id: "changelog/6.0.0",
        kind: "release",
        title: { en: "6.0.0", fr: "6.0.0" },
        updated: "2026-10-17",
        release: {
            version: "6.0.0",
            url: "https://github.com/moxondev/api/releases/tag/6.0.0",
            summary: {
                en: "Identifiers out of URLs, v1–v3 retired, rate limit headers.",
                fr: "Identifiants hors des URL, retrait de v1–v3, en-têtes de limite.",
            },
        },
        sections: [
            { id: "", blocks: [] },
            {
                id: "api",
                level: 2,
                title: { en: "API", fr: "API" },
                blocks: [
                    {
                        type: "list",
                        items: [
                            {
                                en: "**[GET /captcha](ref:captcha)** now answers in `challenge` mode **by default**: the image comes with a signed token instead of the answer in clear, and its rendering is hardened against automated reading. The historical generator stays available through `?mode=image`, for anyone who needs to read the answer server-side.",
                                fr: "L'endpoint **[GET /captcha](ref:captcha)** répond désormais en mode `challenge` **par défaut** : l'image arrive avec un jeton signé plutôt qu'avec la réponse en clair, et son rendu est durci contre la lecture automatique. Le générateur historique reste disponible via `?mode=image`, pour qui a besoin de récupérer la réponse côté serveur.",
                            },
                            {
                                en: "Versions **`v1`, `v2` and `v3`** are retired, along with all the untyped JavaScript they shared. The API now serves only `v4`, `v5` and `v6` — install `@20syldev/api@5.9.0` if you still need an older one.",
                                fr: "Les versions **`v1`, `v2` et `v3`** sont retirées, avec tout le JavaScript non typé qu'elles partageaient. L'API ne sert plus que `v4`, `v5` et `v6` — installez `@20syldev/api@5.9.0` pour qui en a encore besoin.",
                            },
                            {
                                en: "**[POST /levenshtein](ref:levenshtein)** moves from `GET` to `POST`: the two strings being compared no longer travel in the URL, and therefore no longer through browser history or the logs of any intermediary.",
                                fr: "L'endpoint **[POST /levenshtein](ref:levenshtein)** passe en `POST` : les deux textes comparés ne transitent plus par l'URL, donc plus par l'historique de navigation ni les journaux d'un intermédiaire.",
                            },
                            {
                                en: "Sensitive identifiers leave the URL: `DELETE /chat/:token` becomes **[POST /chat/clear](ref:chat/clear)**, and `PATCH`/`DELETE /tic-tac-toe/:game` become **[POST /tic-tac-toe/play](ref:tic-tac-toe/play)** and **[POST /tic-tac-toe/forfeit](ref:tic-tac-toe/forfeit)**. The `PATCH` and `DELETE` methods disappear from the API entirely.",
                                fr: "Les identifiants sensibles sortent des URL : `DELETE /chat/:token` devient **[POST /chat/clear](ref:chat/clear)**, et `PATCH`/`DELETE /tic-tac-toe/:game` deviennent **[POST /tic-tac-toe/play](ref:tic-tac-toe/play)** et **[POST /tic-tac-toe/forfeit](ref:tic-tac-toe/forfeit)**. Les méthodes `PATCH` et `DELETE` disparaissent de l'API.",
                            },
                            {
                                en: "Error responses now return `status` as a **number** rather than a string.",
                                fr: "Les réponses d'erreur renvoient `status` en **nombre** plutôt qu'en chaîne de caractères.",
                            },
                            {
                                en: "Every response now carries the `X-RateLimit-Limit`, `X-RateLimit-Remaining` and `X-RateLimit-Reset` headers, and a `Retry-After` accompanies a `429` refusal — a client can finally pace itself instead of discovering its limit by hitting it.",
                                fr: "Toute réponse porte désormais les en-têtes `X-RateLimit-Limit`, `X-RateLimit-Remaining` et `X-RateLimit-Reset`, et un `Retry-After` accompagne les refus `429` — un client peut enfin s'auto-réguler au lieu de découvrir sa limite en la dépassant.",
                            },
                            {
                                en: "**[POST /hyperplanning](ref:hyperplanning)** is **deprecated**: it keeps working on every version, but `v6` no longer lists it among its available endpoints. It will be removed for good in `7.0.0`.",
                                fr: "L'endpoint **[POST /hyperplanning](ref:hyperplanning)** est **déprécié** : il continue de fonctionner sur toutes les versions, mais `v6` ne le liste plus parmi ses endpoints disponibles. Il sera retiré pour de bon en `7.0.0`.",
                            },
                        ],
                    },
                ],
            },
            {
                id: "documentation",
                level: 2,
                title: { en: "Documentation", fr: "Documentation" },
                blocks: [
                    {
                        type: "list",
                        items: [
                            {
                                en: "Added the **v6** documentation, in English and French, with its own sidebar, version switcher entry and changelog.",
                                fr: "Ajout de la documentation **v6**, en français et en anglais, avec sa propre sidebar, son entrée dans le sélecteur de version et son changelog.",
                            },
                            {
                                en: "Rewrote the pages of the four endpoints whose method or path changed, each carrying a callout explaining what moved and why.",
                                fr: "Réécriture des pages des quatre endpoints dont la méthode ou le chemin change, chacune portant un encart expliquant ce qui bouge et pourquoi.",
                            },
                            {
                                en: "Documented the new rate limit headers on the **[Authentication](ref:authentication)** page, and flagged the `status` type change on **[Getting Started](ref:index)**.",
                                fr: "Documentation des nouveaux en-têtes de limite sur la page **[Authentification](ref:authentication)**, et signalement du changement de type de `status` sur **[Commencer](ref:index)**.",
                            },
                            {
                                en: "Sidebar and Playground no longer offer `PATCH` or `DELETE` anywhere in v6, and the endpoint registry now describes per-version differences so v4 and v5 keep showing their own methods.",
                                fr: "La sidebar et le Playground ne proposent plus aucun `PATCH` ni `DELETE` en v6, et le registre d'endpoints décrit désormais les différences par version pour que v4 et v5 conservent leurs propres méthodes.",
                            },
                            {
                                en: "Pages for `v1`, `v2` and `v3` now carry a banner stating the API no longer serves them.",
                                fr: "Les pages de `v1`, `v2` et `v3` portent maintenant un bandeau indiquant que l'API ne les sert plus.",
                            },
                            {
                                en: "Moved the paid plans to Patreon and updated their prices.",
                                fr: "Passage des offres payantes sur Patreon et mise à jour de leurs tarifs.",
                            },
                        ],
                    },
                ],
            },
        ],
    },
};
