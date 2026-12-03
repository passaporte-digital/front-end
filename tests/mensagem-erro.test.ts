import { mensagemErroHttp } from "@/features/api/mensagemErroHttp";

const createMockResponse = (status: number, body?: unknown) => ({
  status,
  ok: status >= 200 && status < 300,
  json: jest.fn().mockResolvedValue(body ?? {}),
  text: jest.fn().mockResolvedValue(JSON.stringify(body ?? {})),
}) as unknown as Response;

describe("mensagemErroHttp", () => {
  it("deve retornar detalhe para 400 (Bad Request)", async () => {
    const response = createMockResponse(400, { detail: "Email já cadastrado" });
    const result = await mensagemErroHttp(response, "fallback");
    expect(result).toBe("Email já cadastrado");
  });

  it("deve retornar fallback para 400 sem detalhe", async () => {
    const response = createMockResponse(400, {});
    const result = await mensagemErroHttp(response, "Confira os dados informados");
    expect(result).toBe("Confira os dados informados e tente novamente.");
  });

  it("deve retornar mensagem padrão para 401 (Unauthorized)", async () => {
    const response = createMockResponse(401, { detail: "Token inválido" });
    const result = await mensagemErroHttp(response, "fallback");
    expect(result).toBe("Sua sessão expirou. Entre novamente.");
  });

  it("deve retornar mensagem padrão para 403 (Forbidden)", async () => {
    const response = createMockResponse(403, { detail: "Acesso negado" });
    const result = await mensagemErroHttp(response, "fallback");
    expect(result).toBe("Você não tem permissão para realizar esta ação.");
  });

  it("deve retornar mensagem padrão para 404 (Not Found)", async () => {
    const response = createMockResponse(404, { detail: "Não encontrado" });
    const result = await mensagemErroHttp(response, "fallback");
    expect(result).toBe("O item solicitado não foi encontrado. Atualize a página e tente novamente.");
  });

  it("deve retornar detalhe para 409 (Conflict) ou fallback", async () => {
    const responseWithDetail = createMockResponse(409, { detail: "Já existe" });
    const resultWithDetail = await mensagemErroHttp(responseWithDetail, "fallback");
    expect(resultWithDetail).toBe("Já existe");

    const responseWithoutDetail = createMockResponse(409, {});
    const resultWithoutDetail = await mensagemErroHttp(responseWithoutDetail, "fallback");
    expect(resultWithoutDetail).toBe("Esta ação não pode ser concluída porque os dados foram alterados. Atualize a página e tente novamente.");
  });

  it("deve retornar mensagem para 413 (Payload Too Large)", async () => {
    const response = createMockResponse(413);
    const result = await mensagemErroHttp(response, "fallback");
    expect(result).toBe("O arquivo enviado excede o tamanho permitido.");
  });

  it("deve retornar mensagem genérica para 500+ (Server Error)", async () => {
    const response500 = createMockResponse(500);
    const result500 = await mensagemErroHttp(response500, "fallback");
    expect(result500).toBe("O serviço está temporariamente indisponível. Tente novamente mais tarde.");

    const response503 = createMockResponse(503);
    const result503 = await mensagemErroHttp(response503, "fallback");
    expect(result503).toBe("O serviço está temporariamente indisponível. Tente novamente mais tarde.");
  });

  it("deve retornar fallback para códigos não mapeados", async () => {
    const response = createMockResponse(418); // I'm a teapot
    const result = await mensagemErroHttp(response, "Mensagem personalizada");
    expect(result).toBe("Mensagem personalizada");
  });

  it("deve extrair erro de validation errors object com valores string", async () => {
    const response = createMockResponse(422, {
      errors: {
        email: "Email inválido",
        senha: "Senha muito curta",
      },
    });
    const result = await mensagemErroHttp(response, "fallback");
    expect(result).toBe("Email inválido");
  });

  it("deve lidar com resposta sem JSON (erro de parsing)", async () => {
    const response = {
      status: 500,
      ok: false,
      json: jest.fn().mockRejectedValue(new Error("Not JSON")),
      text: jest.fn().mockResolvedValue("Internal Server Error"),
    } as unknown as Response;

    const result = await mensagemErroHttp(response, "fallback");
    expect(result).toBe("O serviço está temporariamente indisponível. Tente novamente mais tarde.");
  });

  it("deve lidar com detail como string direta no corpo", async () => {
    const response = createMockResponse(400, { detail: "Campo nome é obrigatório" });
    const result = await mensagemErroHttp(response, "fallback");
    expect(result).toBe("Campo nome é obrigatório");
  });
});