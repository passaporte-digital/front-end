import { mensagemErroHttp } from "@/features/api/mensagemErroHttp";

function resposta(status: number, corpo?: unknown): Response {
  return { status, ok: status >= 200 && status < 300, json: async () => { if (corpo === undefined) throw new Error("sem JSON"); return corpo; } } as Response;
}

describe("mensagemErroHttp", () => {
  it("deve priorizar mensagem de validação de campo", async () => {
    await expect(mensagemErroHttp(resposta(400, { errors: { nome: "Informe o nome" } }), "fallback")).resolves.toBe("Informe o nome");
  });
  it("deve mapear erros de sessão, permissão, não encontrado e conflito", async () => {
    await expect(mensagemErroHttp(resposta(401), "fallback")).resolves.toMatch(/sessão expirou/i);
    await expect(mensagemErroHttp(resposta(403), "fallback")).resolves.toMatch(/permissão/i);
    await expect(mensagemErroHttp(resposta(404), "fallback")).resolves.toMatch(/não foi encontrado/i);
    await expect(mensagemErroHttp(resposta(409), "fallback")).resolves.toMatch(/não pode ser concluída/i);
  });
  it("deve mapear limite de arquivo e falhas 5xx sem expor detalhe interno", async () => {
    await expect(mensagemErroHttp(resposta(413), "fallback")).resolves.toMatch(/tamanho permitido/i);
    await expect(mensagemErroHttp(resposta(500, { detail: "stack trace secreto" }), "fallback")).resolves.toMatch(/temporariamente indisponível/i);
    await expect(mensagemErroHttp(resposta(500, { detail: "stack trace secreto" }), "fallback")).resolves.not.toContain("secreto");
  });
  it("deve usar fallback para status desconhecido e resposta inválida", async () => {
    await expect(mensagemErroHttp(resposta(418), "mensagem padrão")).resolves.toBe("mensagem padrão");
    await expect(mensagemErroHttp(resposta(400), "fallback")).resolves.toMatch(/dados informados/i);
  });
});
