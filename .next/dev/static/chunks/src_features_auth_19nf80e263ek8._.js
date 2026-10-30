(()=>{"use strict";(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/features/auth/components/LoginForm.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LoginForm",
    ()=>LoginForm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$hooks$2f$useLogin$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/auth/hooks/useLogin.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
function LoginForm() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(51);
    if ($[0] !== "c7149085f45169d40e956c75940521cd61b16088972af265d6f6152570519980") {
        for(let $i = 0; $i < 51; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "c7149085f45169d40e956c75940521cd61b16088972af265d6f6152570519980";
    }
    const { email, setEmail, senha, setSenha, lembrarAcesso, setLembrarAcesso, mostrarSenha, setMostrarSenha, carregando, erro, handleLogin } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$hooks$2f$useLogin$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLogin"])();
    let t0;
    let t1;
    let t2;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-16 h-16 md:w-20 md:h-20 flex items-center justify-center",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                src: "/images/user_icon_login_96x100.png",
                alt: "\xCDcone de Usu\xE1rio",
                width: 80,
                height: 84,
                className: "w-full h-auto object-contain"
            }, void 0, false, {
                fileName: "[project]/src/features/auth/components/LoginForm.tsx",
                lineNumber: 32,
                columnNumber: 86
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/features/auth/components/LoginForm.tsx",
            lineNumber: 32,
            columnNumber: 10
        }, this);
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
            className: "text-2xl md:text-3xl font-bold text-[#000000] mt-2 text-center",
            children: "Bem vindo(a)!"
        }, void 0, false, {
            fileName: "[project]/src/features/auth/components/LoginForm.tsx",
            lineNumber: 33,
            columnNumber: 10
        }, this);
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-sm md:text-base text-[#626466] mt-1 text-center",
            children: "Faça login para continuar"
        }, void 0, false, {
            fileName: "[project]/src/features/auth/components/LoginForm.tsx",
            lineNumber: 34,
            columnNumber: 10
        }, this);
        $[1] = t0;
        $[2] = t1;
        $[3] = t2;
    } else {
        t0 = $[1];
        t1 = $[2];
        t2 = $[3];
    }
    let t3;
    if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            htmlFor: "email",
            className: "block text-sm md:text-base font-semibold text-gray-800 mb-1.5",
            children: "E-mail"
        }, void 0, false, {
            fileName: "[project]/src/features/auth/components/LoginForm.tsx",
            lineNumber: 45,
            columnNumber: 10
        }, this);
        $[4] = t3;
    } else {
        t3 = $[4];
    }
    let t4;
    if ($[5] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "absolute left-3.5 flex items-center pointer-events-none",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                src: "/images/email_icon_24x24.png",
                alt: "",
                width: 20,
                height: 20,
                className: "w-5 h-5 object-contain opacity-80"
            }, void 0, false, {
                fileName: "[project]/src/features/auth/components/LoginForm.tsx",
                lineNumber: 52,
                columnNumber: 84
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/features/auth/components/LoginForm.tsx",
            lineNumber: 52,
            columnNumber: 10
        }, this);
        $[5] = t4;
    } else {
        t4 = $[5];
    }
    let t5;
    if ($[6] !== setEmail) {
        t5 = ({
            "LoginForm[<input>.onChange]": (e)=>setEmail(e.target.value)
        })["LoginForm[<input>.onChange]"];
        $[6] = setEmail;
        $[7] = t5;
    } else {
        t5 = $[7];
    }
    let t6;
    if ($[8] !== email || $[9] !== t5) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-full mt-6",
            children: [
                t3,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative flex items-center",
                    children: [
                        t4,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            id: "email",
                            type: "email",
                            required: true,
                            value: email,
                            onChange: t5,
                            placeholder: "Digite seu e-mail",
                            className: "w-full h-12 md:h-14 bg-white text-base text-gray-700 pl-11 pr-4 rounded-xl border border-[#00579D] focus:outline-none focus:ring-2 focus:ring-[#00579D] transition-all"
                        }, void 0, false, {
                            fileName: "[project]/src/features/auth/components/LoginForm.tsx",
                            lineNumber: 69,
                            columnNumber: 91
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/features/auth/components/LoginForm.tsx",
                    lineNumber: 69,
                    columnNumber: 43
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/auth/components/LoginForm.tsx",
            lineNumber: 69,
            columnNumber: 10
        }, this);
        $[8] = email;
        $[9] = t5;
        $[10] = t6;
    } else {
        t6 = $[10];
    }
    let t7;
    if ($[11] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            htmlFor: "senha",
            className: "block text-sm md:text-base font-semibold text-gray-800 mb-1.5",
            children: "Senha"
        }, void 0, false, {
            fileName: "[project]/src/features/auth/components/LoginForm.tsx",
            lineNumber: 78,
            columnNumber: 10
        }, this);
        $[11] = t7;
    } else {
        t7 = $[11];
    }
    let t8;
    if ($[12] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "absolute left-3.5 flex items-center pointer-events-none",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                src: "/images/lock_password_icon_24x24.png",
                alt: "",
                width: 20,
                height: 20,
                className: "w-5 h-5 object-contain opacity-80"
            }, void 0, false, {
                fileName: "[project]/src/features/auth/components/LoginForm.tsx",
                lineNumber: 85,
                columnNumber: 84
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/features/auth/components/LoginForm.tsx",
            lineNumber: 85,
            columnNumber: 10
        }, this);
        $[12] = t8;
    } else {
        t8 = $[12];
    }
    const t9 = mostrarSenha ? "text" : "password";
    let t10;
    if ($[13] !== setSenha) {
        t10 = ({
            "LoginForm[<input>.onChange]": (e_0)=>setSenha(e_0.target.value)
        })["LoginForm[<input>.onChange]"];
        $[13] = setSenha;
        $[14] = t10;
    } else {
        t10 = $[14];
    }
    let t11;
    if ($[15] !== senha || $[16] !== t10 || $[17] !== t9) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
            id: "senha",
            type: t9,
            required: true,
            value: senha,
            onChange: t10,
            placeholder: "Digite sua senha",
            className: "w-full h-12 md:h-14 bg-white text-base text-gray-700 pl-11 pr-11 rounded-xl border border-[#00579D] focus:outline-none focus:ring-2 focus:ring-[#00579D] transition-all"
        }, void 0, false, {
            fileName: "[project]/src/features/auth/components/LoginForm.tsx",
            lineNumber: 103,
            columnNumber: 11
        }, this);
        $[15] = senha;
        $[16] = t10;
        $[17] = t9;
        $[18] = t11;
    } else {
        t11 = $[18];
    }
    let t12;
    if ($[19] !== setMostrarSenha) {
        t12 = ({
            "LoginForm[<button>.onClick]": ()=>setMostrarSenha(_LoginFormButtonOnClickSetMostrarSenha)
        })["LoginForm[<button>.onClick]"];
        $[19] = setMostrarSenha;
        $[20] = t12;
    } else {
        t12 = $[20];
    }
    const t13 = mostrarSenha ? "Ocultar senha" : "Ver senha";
    let t14;
    if ($[21] === Symbol.for("react.memo_cache_sentinel")) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
            src: "/images/eye_icon_27x19.png",
            alt: "",
            width: 22,
            height: 16,
            className: "w-5 h-auto object-contain"
        }, void 0, false, {
            fileName: "[project]/src/features/auth/components/LoginForm.tsx",
            lineNumber: 124,
            columnNumber: 11
        }, this);
        $[21] = t14;
    } else {
        t14 = $[21];
    }
    let t15;
    if ($[22] !== t12 || $[23] !== t13) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            onClick: t12,
            "aria-label": t13,
            className: "absolute right-3 p-1.5 text-gray-500 hover:text-gray-700 focus:outline-none cursor-pointer",
            children: t14
        }, void 0, false, {
            fileName: "[project]/src/features/auth/components/LoginForm.tsx",
            lineNumber: 131,
            columnNumber: 11
        }, this);
        $[22] = t12;
        $[23] = t13;
        $[24] = t15;
    } else {
        t15 = $[24];
    }
    let t16;
    if ($[25] !== t11 || $[26] !== t15) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-full mt-4",
            children: [
                t7,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative flex items-center",
                    children: [
                        t8,
                        t11,
                        t15
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/features/auth/components/LoginForm.tsx",
                    lineNumber: 140,
                    columnNumber: 44
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/auth/components/LoginForm.tsx",
            lineNumber: 140,
            columnNumber: 11
        }, this);
        $[25] = t11;
        $[26] = t15;
        $[27] = t16;
    } else {
        t16 = $[27];
    }
    let t17;
    if ($[28] !== setLembrarAcesso) {
        t17 = ({
            "LoginForm[<input>.onChange]": (e_1)=>setLembrarAcesso(e_1.target.checked)
        })["LoginForm[<input>.onChange]"];
        $[28] = setLembrarAcesso;
        $[29] = t17;
    } else {
        t17 = $[29];
    }
    let t18;
    if ($[30] !== lembrarAcesso || $[31] !== t17) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
            type: "checkbox",
            checked: lembrarAcesso,
            onChange: t17,
            className: "appearance-none w-5 h-5 bg-white border border-[#00579D] rounded checkbox-personalizado shrink-0 cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#00579D]"
        }, void 0, false, {
            fileName: "[project]/src/features/auth/components/LoginForm.tsx",
            lineNumber: 159,
            columnNumber: 11
        }, this);
        $[30] = lembrarAcesso;
        $[31] = t17;
        $[32] = t18;
    } else {
        t18 = $[32];
    }
    let t19;
    if ($[33] === Symbol.for("react.memo_cache_sentinel")) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-xs md:text-sm text-[#626466]",
            children: "Lembrar meu acesso"
        }, void 0, false, {
            fileName: "[project]/src/features/auth/components/LoginForm.tsx",
            lineNumber: 168,
            columnNumber: 11
        }, this);
        $[33] = t19;
    } else {
        t19 = $[33];
    }
    let t20;
    if ($[34] !== t18) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "flex items-center gap-2 cursor-pointer select-none",
            children: [
                t18,
                t19
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/auth/components/LoginForm.tsx",
            lineNumber: 175,
            columnNumber: 11
        }, this);
        $[34] = t18;
        $[35] = t20;
    } else {
        t20 = $[35];
    }
    let t21;
    if ($[36] === Symbol.for("react.memo_cache_sentinel")) {
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: "#",
            className: "text-xs md:text-sm font-medium text-[#00579D] hover:underline",
            children: "Esqueci minha senha"
        }, void 0, false, {
            fileName: "[project]/src/features/auth/components/LoginForm.tsx",
            lineNumber: 183,
            columnNumber: 11
        }, this);
        $[36] = t21;
    } else {
        t21 = $[36];
    }
    let t22;
    if ($[37] !== t20) {
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-full flex items-center justify-between gap-2 mt-4 flex-wrap",
            children: [
                t20,
                t21
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/auth/components/LoginForm.tsx",
            lineNumber: 190,
            columnNumber: 11
        }, this);
        $[37] = t20;
        $[38] = t22;
    } else {
        t22 = $[38];
    }
    let t23;
    if ($[39] !== erro) {
        t23 = erro && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "w-full text-xs md:text-sm text-red-600 font-medium text-center mt-3 bg-red-50 py-1.5 px-3 rounded-lg border border-red-200",
            children: erro
        }, void 0, false, {
            fileName: "[project]/src/features/auth/components/LoginForm.tsx",
            lineNumber: 198,
            columnNumber: 19
        }, this);
        $[39] = erro;
        $[40] = t23;
    } else {
        t23 = $[40];
    }
    const t24 = carregando ? "Entrando..." : "Entrar";
    let t25;
    if ($[41] !== carregando || $[42] !== t24) {
        t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "submit",
            disabled: carregando,
            className: "w-full h-12 md:h-14 bg-[#00579D] text-white font-bold text-lg md:text-xl rounded-xl mt-6 shadow-md hover:bg-white hover:text-[#00579D] hover:border hover:border-[#00579D] active:scale-[0.99] transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed",
            children: t24
        }, void 0, false, {
            fileName: "[project]/src/features/auth/components/LoginForm.tsx",
            lineNumber: 207,
            columnNumber: 11
        }, this);
        $[41] = carregando;
        $[42] = t24;
        $[43] = t25;
    } else {
        t25 = $[43];
    }
    let t26;
    if ($[44] !== handleLogin || $[45] !== t16 || $[46] !== t22 || $[47] !== t23 || $[48] !== t25 || $[49] !== t6) {
        t26 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-full max-w-md sm:max-w-[440px] lg:max-w-[480px]",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                onSubmit: handleLogin,
                className: "w-full flex flex-col items-center rounded-3xl bg-[#E3EDFF]/80 backdrop-blur-md border border-white/40 shadow-2xl p-6 sm:p-8 md:p-10",
                children: [
                    t0,
                    t1,
                    t2,
                    t6,
                    t16,
                    t22,
                    t23,
                    t25
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/auth/components/LoginForm.tsx",
                lineNumber: 216,
                columnNumber: 78
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/features/auth/components/LoginForm.tsx",
            lineNumber: 216,
            columnNumber: 11
        }, this);
        $[44] = handleLogin;
        $[45] = t16;
        $[46] = t22;
        $[47] = t23;
        $[48] = t25;
        $[49] = t6;
        $[50] = t26;
    } else {
        t26 = $[50];
    }
    return t26;
}
_s(LoginForm, "bGAeUJMlwUkx4EFecoTSJf9gjTU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$hooks$2f$useLogin$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLogin"]
    ];
});
_c = LoginForm;
function _LoginFormButtonOnClickSetMostrarSenha(v) {
    return !v;
}
var _c;
__turbopack_context__.k.register(_c, "LoginForm");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/features/auth/hooks/useLogin.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useLogin",
    ()=>useLogin
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$services$2f$auth$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/auth/services/auth.service.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
// Define a tela inicial de acordo com o perfil do usuário autenticado
async function obterRotaInicial() {
    try {
        const usuario = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$services$2f$auth$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authService"].obterUsuarioAtual();
        return usuario.role === "PROFESSOR" ? "/professor" : "/aluno/principal";
    } catch  {
        return "/aluno/principal";
    }
}
function useLogin() {
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [email, setEmail] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [senha, setSenha] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [lembrarAcesso, setLembrarAcesso] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [mostrarSenha, setMostrarSenha] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [carregando, setCarregando] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [erro, setErro] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    async function handleLogin(event) {
        event.preventDefault();
        setErro("");
        setCarregando(true);
        try {
            const token = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$services$2f$auth$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authService"].login({
                email,
                senha
            });
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$services$2f$auth$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authService"].saveToken(token, lembrarAcesso);
            router.push(await obterRotaInicial());
        } catch (err) {
            if (err instanceof TypeError && err.message.toLowerCase().includes("fetch")) {
                setErro("Erro de conexão (Failed to fetch). Verificar se o backend está rodando na porta 8080 e se o CORS está liberado.");
            } else if (err instanceof Error) {
                setErro(err.message);
            } else {
                setErro("Não foi possível realizar o login. Tente novamente.");
            }
        } finally{
            setCarregando(false);
        }
    }
    return {
        email,
        setEmail,
        senha,
        setSenha,
        lembrarAcesso,
        setLembrarAcesso,
        mostrarSenha,
        setMostrarSenha,
        carregando,
        erro,
        handleLogin
    };
}
_s(useLogin, "vHaqBCq+R8d+6SqeQJxHpeAluIQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/features/auth/services/auth.service.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "authService",
    ()=>authService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
const API_BASE = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";
const authService = {
    async login (credentials) {
        const endpoint = `${API_BASE}/auth/login`;
        const response = await fetch(endpoint, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: credentials.email.trim(),
                password: credentials.senha
            })
        });
        if (!response.ok) {
            const errorDetails = await response.text().catch(()=>"");
            if (response.status === 401 || response.status === 403) {
                throw new Error("Email ou senha incorretos.");
            }
            throw new Error(`Erro ${response.status}: ${errorDetails || "Falha na autenticação"}`);
        }
        const rawText = await response.text();
        let data;
        try {
            data = JSON.parse(rawText);
        } catch  {
            // Caso o backend Java retorne o token em texto puro (raw string)
            data = rawText.trim();
        }
        let token;
        if (typeof data === "string") {
            token = data;
        } else if (typeof data === "object" && data !== null) {
            const obj = data;
            token = obj.token ?? obj.accessToken ?? obj.jwt ?? obj.data?.token;
        }
        if (!token) {
            throw new Error("A API respondeu com sucesso (200), mas não retornou o token esperado no corpo.");
        }
        return token;
    },
    saveToken (token, persist) {
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        const storage = persist ? localStorage : sessionStorage;
        storage.setItem("token", token);
    },
    getToken () {
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        return localStorage.getItem("token") ?? sessionStorage.getItem("token");
    },
    async obterUsuarioAtual () {
        const token = this.getToken();
        const response = await fetch(`${API_BASE}/users/me`, {
            headers: token ? {
                Authorization: `Bearer ${token}`
            } : {},
            cache: "no-store"
        });
        if (!response.ok) {
            throw new Error(`Erro ${response.status}: não foi possível carregar o usuário logado.`);
        }
        return await response.json();
    },
    logout () {
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        localStorage.removeItem("token");
        sessionStorage.removeItem("token");
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);})()

//# sourceMappingURL=src_features_auth_19nf80e263ek8._.js.map