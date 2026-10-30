import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { test } from "node:test";
import ts from "typescript";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// Executa os módulos TypeScript com HTTP, navegação e estado isolados.
function carregar(arquivo, dependencias = {}, globais = {}) {
    const fonte = readFileSync(path.join(__dirname, "..", arquivo), "utf8");
    const { outputText } = ts.transpileModule(fonte, {
        compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
    });
    const exports = {};
    vm.runInNewContext(outputText, {
        exports,
        require(nome) {
            assert.ok(nome in dependencias, `Dependência inesperada: ${nome}`);
            return dependencias[nome];
        },
        Error, TypeError,
        ...globais,
    });
    return exports;
}

function preparar(respostas) {
    const localStorage = new Map();
    const sessionStorage = new Map();
    function storage(mapa) {
        return {
            getItem: (chave) => mapa.get(chave) ?? null,
            setItem: (chave, valor) => mapa.set(chave, valor),
            removeItem: (chave) => mapa.delete(chave),
        };
    }
    const chamadas = [];
    const { authService } = carregar("src/features/auth/services/auth.service.ts", {}, {
        window: {},
        localStorage: storage(localStorage),
        sessionStorage: storage(sessionStorage),
        async fetch(url, opcoes) {
            chamadas.push({ url, opcoes });
            assert.ok(respostas.length, "Requisição inesperada");
            return respostas.shift();
        },
    });
    const estados = [];
    const rotas = [];
    const { useLogin: executarHook } = carregar("src/features/auth/hooks/useLogin.ts", {
        react: {
            useState(inicial) {
                const indice = estados.length;
                estados.push(inicial);
                return [inicial, (valor) => { estados[indice] = valor; }];
            },
        },
        "next/navigation": { useRouter: () => ({ replace: (rota) => rotas.push(rota) }) },
        "../services/auth.service": { authService },
    });
    return { authService, estados, rotas, chamadas, localStorage, sessionStorage, login: executarHook() };
}

const json = (valor, status = 200) => new Response(JSON.stringify(valor), { status });
const enviar = (cenario) => cenario.login.handleLogin({ preventDefault() {} });

for (const [perfil, rota] of [["PROFESSOR", "/professor"], ["ALUNO", "/aluno/principal"]]) {
    test(`Login de ${perfil} abre a tela correta usando o proxy`, async () => {
        const cenario = preparar([json({ token: "token-novo" }), json({ role: perfil })]);
        cenario.localStorage.set("token", "token-antigo");
        await enviar(cenario);
        assert.deepEqual(cenario.rotas, [rota]);
        assert.equal(cenario.estados[5], "");
        assert.equal(cenario.chamadas[0].url, "/api/backend/auth/login");
        assert.equal(cenario.chamadas[1].url, "/api/backend/users/me");
        assert.equal(cenario.chamadas[1].opcoes.headers.Authorization, "Bearer token-novo");
        assert.equal(cenario.localStorage.has("token"), false);
    });
}

for (const status of [401, 403]) {
    test(`Credenciais rejeitadas (${status}) exibem mensagem sem navegar`, async () => {
        const cenario = preparar([json({}, status)]);
        await enviar(cenario);
        assert.deepEqual(cenario.rotas, []);
        assert.equal(cenario.estados[5], "Email ou senha incorretos.");
        assert.equal(cenario.authService.getToken(), null);
        assert.equal(cenario.estados[4], false);
    });
}

test("Falha ao consultar perfil não encaminha para aluno e limpa a sessão", async () => {
    const cenario = preparar([json({ token: "token-novo" }), json({}, 500)]);
    await enviar(cenario);
    assert.deepEqual(cenario.rotas, []);
    assert.match(cenario.estados[5], /não foi possível carregar o usuário/);
    assert.equal(cenario.authService.getToken(), null);
});

test("Perfil desconhecido não permite redirecionamento", async () => {
    const cenario = preparar([json({ token: "token-novo" }), json({ role: "OUTRO" })]);
    await enviar(cenario);
    assert.deepEqual(cenario.rotas, []);
    assert.match(cenario.estados[5], /identificar seu perfil/);
    assert.equal(cenario.authService.getToken(), null);
});

test("Lembrar acesso substitui o token de sessão anterior", () => {
    const cenario = preparar([]);
    cenario.sessionStorage.set("token", "token-antigo");
    cenario.authService.saveToken("token-persistente", true);
    assert.equal(cenario.sessionStorage.has("token"), false);
    assert.equal(cenario.localStorage.get("token"), "token-persistente");
});


