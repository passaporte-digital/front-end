(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/app/(aluno)/aluno/principal/page.module.css [app-client] (css module)", ((__turbopack_context__) => {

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
"[project]/src/app/(aluno)/aluno/principal/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AlunoPrincipalPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/src/app/(aluno)/aluno/principal/page.module.css [app-client] (css module)");
;
var _s = __turbopack_context__.k.signature();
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
    green: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].green ?? "",
    blue: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].blue ?? "",
    red: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].red ?? "",
    yellow: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].yellow ?? ""
};
// Classes CSS dos status das máquinas.
const classesStatus = {
    ATIVA: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].ATIVA ?? "",
    MANUTENCAO: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].MANUTENCAO ?? "",
    PARADA: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].PARADA ?? ""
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
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(15);
    if ($[0] !== "4ecb2671dbb37ac79b33dd4ff6179ffa42aa1ba2b6d47a302e76d2eaf50b831b") {
        for(let $i = 0; $i < 15; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "4ecb2671dbb37ac79b33dd4ff6179ffa42aa1ba2b6d47a302e76d2eaf50b831b";
    }
    const [maquinaSelecionada, setMaquinaSelecionada] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].indicators,
            children: indicadores.map(_AlunoPrincipalPageIndicadoresMap)
        }, void 0, false, {
            fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
            lineNumber: 129,
            columnNumber: 10
        }, this);
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    let t1;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].sectionHeader,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    children: "Mapa de Máquinas"
                }, void 0, false, {
                    fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                    lineNumber: 136,
                    columnNumber: 48
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: "Visualize o status das máquinas por aqui."
                }, void 0, false, {
                    fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                    lineNumber: 136,
                    columnNumber: 73
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
            lineNumber: 136,
            columnNumber: 10
        }, this);
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    let t2;
    if ($[3] !== maquinaSelecionada?.id) {
        t2 = maquinas.map({
            "AlunoPrincipalPage[maquinas.map()]": (maquina)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    title: maquina.nome,
                    "aria-label": `Selecionar ${maquina.codigo}: ${maquina.nome}`,
                    "aria-pressed": maquinaSelecionada?.id === maquina.id,
                    onClick: {
                        "AlunoPrincipalPage[maquinas.map() > <button>.onClick]": ()=>setMaquinaSelecionada(maquina)
                    }["AlunoPrincipalPage[maquinas.map() > <button>.onClick]"],
                    className: [
                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].machinePin,
                        classesStatus[maquina.status],
                        maquinaSelecionada?.id === maquina.id ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].selectedPin ?? "" : ""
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
                    lineNumber: 144,
                    columnNumber: 56
                }, this)
        }["AlunoPrincipalPage[maquinas.map()]"]);
        $[3] = maquinaSelecionada?.id;
        $[4] = t2;
    } else {
        t2 = $[4];
    }
    let t3;
    if ($[5] !== t2) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].map,
            role: "group",
            "aria-label": "Mapa interativo das m\xE1quinas",
            children: t2
        }, void 0, false, {
            fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
            lineNumber: 158,
            columnNumber: 10
        }, this);
        $[5] = t2;
        $[6] = t3;
    } else {
        t3 = $[6];
    }
    let t4;
    if ($[7] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].legend,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: "🟢 Ativa"
                }, void 0, false, {
                    fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                    lineNumber: 166,
                    columnNumber: 41
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: "🟡 Em manutenção"
                }, void 0, false, {
                    fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                    lineNumber: 166,
                    columnNumber: 62
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: "🔴 Parada"
                }, void 0, false, {
                    fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                    lineNumber: 166,
                    columnNumber: 91
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
            lineNumber: 166,
            columnNumber: 10
        }, this);
        $[7] = t4;
    } else {
        t4 = $[7];
    }
    let t5;
    if ($[8] !== t3) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].mapCard,
            children: [
                t1,
                t3,
                t4
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
            lineNumber: 173,
            columnNumber: 10
        }, this);
        $[8] = t3;
        $[9] = t5;
    } else {
        t5 = $[9];
    }
    let t6;
    if ($[10] !== maquinaSelecionada) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].detailsCard,
            children: maquinaSelecionada ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].machineIcon,
                        children: "⚙️"
                    }, void 0, false, {
                        fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                        lineNumber: 181,
                        columnNumber: 72
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: maquinaSelecionada.nome
                    }, void 0, false, {
                        fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                        lineNumber: 181,
                        columnNumber: 118
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            "Código: ",
                            maquinaSelecionada.codigo
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                        lineNumber: 181,
                        columnNumber: 152
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: [
                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].status,
                            classesStatus[maquinaSelecionada.status]
                        ].join(" "),
                        children: nomesStatus[maquinaSelecionada.status]
                    }, void 0, false, {
                        fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                        lineNumber: 181,
                        columnNumber: 194
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].secondaryButton,
                        onClick: {
                            "AlunoPrincipalPage[<button>.onClick]": ()=>setMaquinaSelecionada(null)
                        }["AlunoPrincipalPage[<button>.onClick]"],
                        children: "Voltar ao mapa"
                    }, void 0, false, {
                        fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                        lineNumber: 181,
                        columnNumber: 327
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                lineNumber: 181,
                columnNumber: 70
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].machineIcon,
                        children: "⚒"
                    }, void 0, false, {
                        fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                        lineNumber: 183,
                        columnNumber: 83
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: "Selecione uma máquina"
                    }, void 0, false, {
                        fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                        lineNumber: 183,
                        columnNumber: 128
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "Clique em um equipamento no mapa para ver mais detalhes."
                    }, void 0, false, {
                        fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                        lineNumber: 183,
                        columnNumber: 158
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                lineNumber: 183,
                columnNumber: 81
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
            lineNumber: 181,
            columnNumber: 10
        }, this);
        $[10] = maquinaSelecionada;
        $[11] = t6;
    } else {
        t6 = $[11];
    }
    let t7;
    if ($[12] !== t5 || $[13] !== t6) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].dashboard,
            children: [
                t0,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].machineSection,
                    children: [
                        t5,
                        t6
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                    lineNumber: 191,
                    columnNumber: 48
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
            lineNumber: 191,
            columnNumber: 10
        }, this);
        $[12] = t5;
        $[13] = t6;
        $[14] = t7;
    } else {
        t7 = $[14];
    }
    return t7;
}
_s(AlunoPrincipalPage, "0wS5sVYDpg976n9Q35z9jkPgfUY=");
_c = AlunoPrincipalPage;
function _AlunoPrincipalPageIndicadoresMap(item) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
        className: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].indicator} ${classesIndicador[item.cor]}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                children: item.titulo
            }, void 0, false, {
                fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                lineNumber: 201,
                columnNumber: 101
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$aluno$292f$aluno$2f$principal$2f$page$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].indicatorValue,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: item.icone
                    }, void 0, false, {
                        fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                        lineNumber: 201,
                        columnNumber: 170
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: item.valor
                    }, void 0, false, {
                        fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                        lineNumber: 201,
                        columnNumber: 195
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: item.descricao
                    }, void 0, false, {
                        fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                        lineNumber: 201,
                        columnNumber: 214
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
                lineNumber: 201,
                columnNumber: 131
            }, this)
        ]
    }, item.titulo, true, {
        fileName: "[project]/src/app/(aluno)/aluno/principal/page.tsx",
        lineNumber: 201,
        columnNumber: 10
    }, this);
}
var _c;
__turbopack_context__.k.register(_c, "AlunoPrincipalPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_app_%28aluno%29_aluno_principal_0gotvgcj78znt._.js.map