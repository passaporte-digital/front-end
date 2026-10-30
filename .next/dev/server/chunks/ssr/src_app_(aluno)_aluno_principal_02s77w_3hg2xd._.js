module.exports = [
"[project]/src/app/(aluno)/aluno/principal/page.module.css [app-ssr] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "ATIVA": "page-module__r1KBeG__ATIVA",
  "MANUTENCAO": "page-module__r1KBeG__MANUTENCAO",
  "PARADA": "page-module__r1KBeG__PARADA",
  "blue": "page-module__r1KBeG__blue",
  "dashboard": "page-module__r1KBeG__dashboard",
  "detailsCard": "page-module__r1KBeG__detailsCard",
  "green": "page-module__r1KBeG__green",
  "indicator": "page-module__r1KBeG__indicator",
  "indicatorValue": "page-module__r1KBeG__indicatorValue",
  "indicators": "page-module__r1KBeG__indicators",
  "legend": "page-module__r1KBeG__legend",
  "machineIcon": "page-module__r1KBeG__machineIcon",
  "machinePin": "page-module__r1KBeG__machinePin",
  "machineSection": "page-module__r1KBeG__machineSection",
  "map": "page-module__r1KBeG__map",
  "mapCard": "page-module__r1KBeG__mapCard",
  "red": "page-module__r1KBeG__red",
  "secondaryButton": "page-module__r1KBeG__secondaryButton",
  "sectionHeader": "page-module__r1KBeG__sectionHeader",
  "selectedPin": "page-module__r1KBeG__selectedPin",
  "status": "page-module__r1KBeG__status",
  "yellow": "page-module__r1KBeG__yellow",
});
}),
"[project]/src/app/(aluno)/aluno/principal/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AlunoPrincipalPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/src/app/(aluno)/aluno/principal/page.module.css [app-ssr] (css module)");
"use client";
;
;
;
// Máquinas demonstrativas do mapa.
const maquinas = [
    {
        id: 1,
        codigo: "M-01",
        nome: "Torno CNC",
        status: "ATIVA",
        x: "18%",
        y: "25%"
    },
    {
        id: 2,
        codigo: "M-02",
        nome: "Fresadora",
        status: "MANUTENCAO",
        x: "44%",
        y: "34%"
    },
    {
        id: 3,
        codigo: "M-03",
        nome: "Centro de usinagem",
        status: "ATIVA",
        x: "35%",
        y: "69%"
    },
    {
        id: 4,
        codigo: "M-04",
        nome: "Equipamento industrial",
        status: "PARADA",
        x: "78%",
        y: "28%"
    }
];
// Indicadores do painel.
const indicadores = [
    {
        titulo: "Máquinas ativas",
        valor: "10",
        descricao: "Disponíveis",
        cor: "green",
        icone: "✓"
    },
    {
        titulo: "Solicitações pendentes",
        valor: "6",
        descricao: "Aguardando análise",
        cor: "blue",
        icone: "◷"
    },
    {
        titulo: "Máquinas paradas",
        valor: "2",
        descricao: "Indisponíveis",
        cor: "red",
        icone: "⚠"
    },
    {
        titulo: "Em manutenção",
        valor: "34",
        descricao: "Em atendimento",
        cor: "yellow",
        icone: "⚒"
    }
];
// Classes CSS dos indicadores.
const classesIndicador = {
    green: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].green ?? "",
    blue: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].blue ?? "",
    red: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].red ?? "",
    yellow: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].yellow ?? ""
};
// Classes CSS dos status das máquinas.
const classesStatus = {
    ATIVA: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].ATIVA ?? "",
    MANUTENCAO: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].MANUTENCAO ?? "",
    PARADA: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].PARADA ?? ""
};
// Nomes apresentados ao usuário.
const nomesStatus = {
    ATIVA: "Ativa",
    MANUTENCAO: "Em manutenção",
    PARADA: "Parada"
};
// Ícones apresentados no mapa.
const iconesStatus = {
    ATIVA: "✓",
    MANUTENCAO: "⚒",
    PARADA: "!"
};
function AlunoPrincipalPage() {
    const [maquinaSelecionada, setMaquinaSelecionada] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].dashboard,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].indicators,
                children: indicadores.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                        className: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].indicator} ${classesIndicador[item.cor]}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: item.titulo
                            }, void 0, false, {
                                fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                                lineNumber: 143,
                                columnNumber: 25
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].indicatorValue,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: item.icone
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                                        lineNumber: 146,
                                        columnNumber: 29
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: item.valor
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                                        lineNumber: 147,
                                        columnNumber: 29
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                        children: item.descricao
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                                        lineNumber: 148,
                                        columnNumber: 29
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                                lineNumber: 145,
                                columnNumber: 25
                            }, this)
                        ]
                    }, item.titulo, true, {
                        fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                        lineNumber: 139,
                        columnNumber: 21
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                lineNumber: 137,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].machineSection,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].mapCard,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].sectionHeader,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        children: "Mapa de Máquinas"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                                        lineNumber: 160,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: "Visualize o status das máquinas por aqui."
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                                        lineNumber: 161,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                                lineNumber: 159,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].map,
                                role: "group",
                                "aria-label": "Mapa interativo das máquinas",
                                children: maquinas.map((maquina)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        title: maquina.nome,
                                        "aria-label": `Selecionar ${maquina.codigo}: ${maquina.nome}`,
                                        "aria-pressed": maquinaSelecionada?.id === maquina.id,
                                        onClick: ()=>setMaquinaSelecionada(maquina),
                                        className: [
                                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].machinePin,
                                            classesStatus[maquina.status],
                                            maquinaSelecionada?.id === maquina.id ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].selectedPin ?? "" : ""
                                        ].join(" "),
                                        style: {
                                            left: maquina.x,
                                            top: maquina.y
                                        },
                                        children: [
                                            iconesStatus[maquina.status],
                                            " ",
                                            maquina.codigo
                                        ]
                                    }, maquina.id, true, {
                                        fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                                        lineNumber: 172,
                                        columnNumber: 29
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                                lineNumber: 166,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].legend,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "🟢 Ativa"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                                        lineNumber: 203,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "🟡 Em manutenção"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                                        lineNumber: 204,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "🔴 Parada"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                                        lineNumber: 205,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                                lineNumber: 202,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                        lineNumber: 158,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].detailsCard,
                        children: maquinaSelecionada ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].machineIcon,
                                    children: "⚙️"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                                    lineNumber: 213,
                                    columnNumber: 29
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    children: maquinaSelecionada.nome
                                }, void 0, false, {
                                    fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                                    lineNumber: 217,
                                    columnNumber: 29
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: [
                                        "Código: ",
                                        maquinaSelecionada.codigo
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                                    lineNumber: 219,
                                    columnNumber: 29
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: [
                                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].status,
                                        classesStatus[maquinaSelecionada.status]
                                    ].join(" "),
                                    children: nomesStatus[maquinaSelecionada.status]
                                }, void 0, false, {
                                    fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                                    lineNumber: 223,
                                    columnNumber: 29
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].secondaryButton,
                                    onClick: ()=>setMaquinaSelecionada(null),
                                    children: "Voltar ao mapa"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                                    lineNumber: 232,
                                    columnNumber: 29
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                            lineNumber: 212,
                            columnNumber: 25
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].machineIcon,
                                    children: "⚒"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                                    lineNumber: 244,
                                    columnNumber: 29
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    children: "Selecione uma máquina"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                                    lineNumber: 248,
                                    columnNumber: 29
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: "Clique em um equipamento no mapa para ver mais detalhes."
                                }, void 0, false, {
                                    fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                                    lineNumber: 250,
                                    columnNumber: 29
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                            lineNumber: 243,
                            columnNumber: 25
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                        lineNumber: 210,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                lineNumber: 155,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
        lineNumber: 134,
        columnNumber: 9
    }, this);
}
}),
];

//# sourceMappingURL=src_app_%28aluno%29_aluno_principal_02s77w_3hg2xd._.js.map