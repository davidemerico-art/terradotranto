module.exports = [
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/app/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/components/StemmaPlaceholder.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>StemmaPlaceholder
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
;
function StemmaPlaceholder({ comune }) {
    const initials = comune.split(" ").map((part)=>part[0]).join("").slice(0, 3).toUpperCase();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "mx-auto w-24",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            viewBox: "0 0 120 140",
            className: "h-24 w-24",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M60 8C45 24 24 24 10 24v44c0 34 24 53 50 64 26-11 50-30 50-64V24C96 24 75 24 60 8Z",
                    fill: "#2563eb",
                    stroke: "#0f172a",
                    strokeWidth: "4"
                }, void 0, false, {
                    fileName: "[project]/components/StemmaPlaceholder.tsx",
                    lineNumber: 16,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                    x: "60",
                    y: "78",
                    textAnchor: "middle",
                    fontSize: "26",
                    fontWeight: "700",
                    fill: "#f8fafc",
                    children: initials
                }, void 0, false, {
                    fileName: "[project]/components/StemmaPlaceholder.tsx",
                    lineNumber: 22,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/StemmaPlaceholder.tsx",
            lineNumber: 15,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/StemmaPlaceholder.tsx",
        lineNumber: 14,
        columnNumber: 5
    }, this);
}
}),
"[project]/data/comuni.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "comuni",
    ()=>comuni,
    "comuniMap",
    ()=>comuniMap
]);
const comuniLecce = [
    "Acquarica del Capo",
    "Alessano",
    "Alezio",
    "Alliste",
    "Andrano",
    "Aradeo",
    "Arnesano",
    "Bagnolo del Salento",
    "Botrugno",
    "Calimera",
    "Campi Salentina",
    "Cannole",
    "Caprarica di Lecce",
    "Carmiano",
    "Carpignano Salentino",
    "Casarano",
    "Castri di Lecce",
    "Castrignano de' Greci",
    "Castrignano del Capo",
    "Castro",
    "Cavallino",
    "Collepasso",
    "Copertino",
    "Corigliano d'Otranto",
    "Corsano",
    "Cursi",
    "Cutrofiano",
    "Diso",
    "Gagliano del Capo",
    "Galatina",
    "Galatone",
    "Gallipoli",
    "Giuggianello",
    "Giurdignano",
    "Guagnano",
    "Lecce",
    "Lequile",
    "Leverano",
    "Lizzanello",
    "Maglie",
    "Martano",
    "Martignano",
    "Matino",
    "Melendugno",
    "Melissano",
    "Melpignano",
    "Miggiano",
    "Minervino di Lecce",
    "Monteroni di Lecce",
    "Montesano Salentino",
    "Morciano di Leuca",
    "Muro Leccese",
    "Nardo",
    "Neviano",
    "Nociglia",
    "Novoli",
    "Ortelle",
    "Otranto",
    "Palmariggi",
    "Parabita",
    "Patu",
    "Poggiardo",
    "Porto Cesareo",
    "Presicce-Acquarica",
    "Racale",
    "Ruffano",
    "Salice Salentino",
    "Salve",
    "Sanarica",
    "San Cesario di Lecce",
    "San Donato di Lecce",
    "San Pietro in Lama",
    "San Cassiano",
    "Sanarica",
    "Santa Cesarea Terme",
    "Scorrano",
    "Secli",
    "Sogliano Cavour",
    "Soleto",
    "Specchia",
    "Spongano",
    "Squinzano",
    "Sternatia",
    "Supersano",
    "Surano",
    "Surbo",
    "Taurisano",
    "Taviano",
    "Tiggiano",
    "Trepuzzi",
    "Tricase",
    "Tuglie",
    "Ugento",
    "Uggiano la Chiesa",
    "Veglie",
    "Vernole",
    "Zollino"
];
const slugify = (value)=>value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const dettagli = {
    lecce: {
        origineStorica: "Lecce nasce come centro messapico e cresce in età romana con il nome Lupiae, diventando un nodo amministrativo e commerciale di primo piano nel Salento.",
        origineMitologica: "Una tradizione locale collega la nascita della città all'eroe Malennio, figura leggendaria che simboleggia le antiche radici pre-romane del territorio.",
        significatoStemma: "Lo stemma civico mostra la lupa sotto il leccio: la lupa richiama il mondo romano, mentre il leccio allude al nome della città."
    },
    otranto: {
        origineStorica: "Otranto è antichissimo porto messapico e poi romano-bizantino; nel Medioevo fu ponte tra Oriente e Occidente e sede arcivescovile strategica.",
        origineMitologica: "Le leggende locali raccontano approdi eroici dal mare ionico-adriatico, in cui Otranto appare come soglia sacra del Salento verso l'Egeo.",
        significatoStemma: "Nello stemma ricorrono elementi marini e difensivi: rappresentano la vocazione portuale e la funzione storica di baluardo adriatico."
    },
    gallipoli: {
        origineStorica: "Gallipoli, antica Kalè Polis in ambito magnogreco, si sviluppa su un'isola fortificata e diventa centro mercantile centrale per olio e traffici marittimi.",
        origineMitologica: "La tradizione popolare lega la città ad un mito di fondazione greca, con eroi navigatori che avrebbero scelto questo approdo naturale.",
        significatoStemma: "Lo stemma con il gallo e simboli marini esprime vigilanza, identità civica e relazione costante con il mare."
    },
    nardo: {
        origineStorica: "Nardo affonda le radici in insediamenti messapici e poi romani; in età moderna diventa uno dei centri più influenti del basso Salento.",
        origineMitologica: "Una tradizione collega il nome a racconti di ninfe e acque sorgive, elementi simbolici del paesaggio neretino.",
        significatoStemma: "Lo stemma neretino celebra antichità, autonomia comunale e legame con il territorio agricolo e feudale."
    },
    ugento: {
        origineStorica: "Ugento è una delle più antiche città messapiche, nota per reperti prestigiosi e continuità abitativa in epoca romana e medievale.",
        origineMitologica: "Secondo la memoria locale, il territorio custodisce culti antichi legati a divinità della fertilità e del mare.",
        significatoStemma: "I simboli araldici richiamano nobiltà civica e stratificazione storica, tra tradizione classica e identità salentina."
    },
    casarano: {
        origineStorica: "Casarano nasce come villaggio rurale in età tardoantica e cresce nel Medioevo grazie alla sua posizione nelle vie interne del Capo di Leuca.",
        origineMitologica: "Le narrazioni popolari parlano di antiche presenze sacre nelle campagne, poi reinterpretate dal cristianesimo locale.",
        significatoStemma: "Lo stemma richiama il ruolo agricolo e la continuità della comunità nel tempo."
    }
};
const comuni = comuniLecce.filter((nome, index, array)=>array.indexOf(nome) === index).map((nome)=>{
    const slug = slugify(nome);
    const base = dettagli[slug];
    if (base) {
        return {
            nome,
            slug,
            ...base
        };
    }
    return {
        nome,
        slug,
        origineStorica: `${nome} si sviluppa come centro rurale e poi urbano nella lunga storia della Terra d'Otranto, tra età messapica, influenza romana e strutture medievali.`,
        origineMitologica: `La tradizione orale di ${nome} conserva racconti di fondazione legati a santi protettori, antichi culti agricoli e leggende del paesaggio salentino.`,
        significatoStemma: `Lo stemma di ${nome} valorizza elementi identitari locali (natura, fede, lavoro e memoria storica), interpretati come segni di appartenenza civica.`
    };
});
const comuniMap = Object.fromEntries(comuni.map((c)=>[
        c.slug,
        c
    ]));
}),
"[project]/app/provincia-lecce/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProvinciaLeccePage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$StemmaPlaceholder$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/StemmaPlaceholder.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$comuni$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/comuni.ts [app-rsc] (ecmascript)");
;
;
;
;
function ProvinciaLeccePage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "mx-auto max-w-6xl px-4 py-10",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "mb-8 rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "text-4xl font-extrabold text-brand-dark",
                        children: "Provincia di Lecce - Comuni e stemmi"
                    }, void 0, false, {
                        fileName: "[project]/app/provincia-lecce/page.tsx",
                        lineNumber: 9,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-4 text-lg text-slate-700",
                        children: "Clicca su ogni stemma per leggere origine storica, origine mitologica e significato araldico del comune."
                    }, void 0, false, {
                        fileName: "[project]/app/provincia-lecce/page.tsx",
                        lineNumber: 12,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/provincia-lecce/page.tsx",
                lineNumber: 8,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$comuni$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["comuni"].map((comune)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                        href: `/provincia-lecce/${comune.slug}`,
                        className: "rounded-2xl bg-white p-5 text-center shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:ring-brand-sea",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$StemmaPlaceholder$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                comune: comune.nome
                            }, void 0, false, {
                                fileName: "[project]/app/provincia-lecce/page.tsx",
                                lineNumber: 25,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "mt-3 text-base font-bold text-slate-900",
                                children: comune.nome
                            }, void 0, false, {
                                fileName: "[project]/app/provincia-lecce/page.tsx",
                                lineNumber: 26,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-1 text-sm text-slate-600",
                                children: "Apri la scheda dello stemma"
                            }, void 0, false, {
                                fileName: "[project]/app/provincia-lecce/page.tsx",
                                lineNumber: 27,
                                columnNumber: 13
                            }, this)
                        ]
                    }, comune.slug, true, {
                        fileName: "[project]/app/provincia-lecce/page.tsx",
                        lineNumber: 20,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/app/provincia-lecce/page.tsx",
                lineNumber: 18,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/provincia-lecce/page.tsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
}),
"[project]/app/provincia-lecce/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/provincia-lecce/page.tsx [app-rsc] (ecmascript)"));
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__e77830d6._.js.map