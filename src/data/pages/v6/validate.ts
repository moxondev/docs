import type { Page } from "@/types/content";

export const page: Page = {
    version: "v6",
    id: "validate",
    kind: "endpoint",
    title: { en: "Validate", fr: "Validation" },
    lead: {
        en: "The `/validate` endpoint checks a `value` against a `type`: `luhn` for card numbers, `iban` or `email`. It returns a `valid` boolean, plus the `country` of an IBAN.",
        fr: "L'endpoint `/validate` vérifie une `value` selon son `type` : `luhn` pour les numéros de carte, `iban` ou `email`. Il retourne un booléen `valid`, et le `country` d'un IBAN.",
    },
    updated: "2026-12-17",
    operations: [
        {
            id: "default",
            method: "get",
            path: "/validate",
            try: true,
            params: [
                {
                    name: "type",
                    type: "enum",
                    in: "query",
                    required: true,
                    options: ["luhn", "iban", "email"],
                },
                {
                    name: "value",
                    type: "string",
                    in: "query",
                    required: true,
                    placeholder: "test@example.com",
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
            aliases: ["parametres"],
            blocks: [
                {
                    type: "params",
                    rows: [
                        {
                            name: "type",
                            required: true,
                            description: {
                                en: "Validation type: `luhn`, `iban`, `email`",
                                fr: "Type de validation : `luhn`, `iban`, `email`",
                            },
                        },
                        {
                            name: "value",
                            required: true,
                            description: {
                                en: "Value to validate",
                                fr: "Valeur à valider (luhn : 12–19 chiffres, iban : 15–34 caractères)",
                            },
                        },
                    ],
                },
            ],
        },
        {
            id: "validation-types",
            level: 2,
            title: { en: "Validation Types", fr: "Types de validation" },
            aliases: ["types-de-validation"],
            blocks: [
                {
                    type: "split",
                    en: [
                        {
                            type: "table",
                            head: ["Type", "Description", "Limits"],
                            rows: [
                                ["`luhn`", "Luhn algorithm (credit card numbers)", "12–19 digits"],
                                ["`iban`", "International Bank Account Number", "15–34 characters"],
                                ["`email`", "Email address format", ""],
                            ],
                            kind: "matrix",
                        },
                    ],
                    fr: [
                        {
                            type: "table",
                            head: ["Type", "Description"],
                            rows: [
                                ["`luhn`", "Algorithme de Luhn (numéros de carte)"],
                                ["`iban`", "Numéro de compte bancaire international"],
                                ["`email`", "Format d'adresse email"],
                            ],
                            kind: "definition",
                        },
                    ],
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
                            name: "valid",
                            type: "`boolean`",
                            description: {
                                en: "Whether the value is valid",
                                fr: "Si la valeur est valide",
                            },
                        },
                        {
                            name: "value",
                            type: "`string`",
                            description: { en: "The validated value", fr: "La valeur validée" },
                        },
                        {
                            name: "country",
                            type: "`string`",
                            description: {
                                en: "Country code (IBAN only)",
                                fr: "Code pays (IBAN uniquement)",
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
                {
                    type: "examples",
                    op: "default",
                    query: { type: "email", value: "user@example.com" },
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
                        en: "If parameters are missing or invalid, the API will return an error:",
                        fr: "Si les paramètres sont manquants ou invalides, l'API retournera une erreur :",
                    },
                },
                {
                    type: "errors",
                    rows: [
                        {
                            message: "Please provide a valid type (?type={luhn|iban|email})",
                            description: {
                                en: "The `type` parameter is absent or empty (`missing_parameter`)",
                                fr: "Le paramètre `type` est absent ou vide (`missing_parameter`)",
                            },
                            status: 400,
                        },
                        {
                            message: "Please provide a valid type (?type={luhn|iban|email})",
                            description: {
                                en: "The `type` value is not one of `luhn`, `iban` and `email` (`invalid_parameter`)",
                                fr: "La valeur de `type` n'est ni `luhn`, ni `iban`, ni `email` (`invalid_parameter`)",
                            },
                            status: 400,
                        },
                        {
                            message: "Please provide a value (&value={value})",
                            description: {
                                en: "The `value` parameter is absent or empty (`invalid_parameter`). It is checked after `type`, so an unknown `type` is reported first",
                                fr: "Le paramètre `value` est absent ou vide (`invalid_parameter`). Il est vérifié après `type` : un `type` inconnu est donc signalé en premier",
                            },
                            status: 400,
                        },
                    ],
                },
            ],
        },
    ],
};
