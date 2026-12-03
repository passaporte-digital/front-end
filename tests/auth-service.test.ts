import { authService } from "@/features/auth/services/auth.service";
import { mensagemErroHttp } from "@/features/api/mensagemErroHttp";

jest.mock("@/features/api/mensagemErroHttp", () => ({
  mensagemErroHttp: jest.fn(),
}));

const fetchMock = jest.fn();
const fetchOriginal = global.fetch;

beforeEach(() => {
  jest.clearAllMocks();
  localStorage.clear();
  sessionStorage.clear();
  global.fetch = fetchMock as typeof fetch;
  (mensagemErroHttp as jest.Mock).mockResolvedValue("Erro genérico");
});

afterEach(() => {
  global.fetch = fetchOriginal;
});

const jsonResponse = (body: unknown, status = 200) => ({
  ok: status >= 200 && status < 300,
  status,
  json: async () => body,
  text: async () => JSON.stringify(body),
}) as Response;

describe("authService", () => {
  describe("login", () => {
    it("deve retornar token quando login bem-sucedido com JSON", async () => {
      fetchMock.mockResolvedValue(jsonResponse({ token: "jwt-token-123" }, 200));

      const token = await authService.login({ email: "teste@exemplo.com", senha: "senha123" });

      expect(token).toBe("jwt-token-123");
      expect(fetchMock).toHaveBeenCalledWith("/api/backend/auth/login", expect.objectContaining({
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: "teste@exemplo.com", password: "senha123" }),
      }));
    });

    it("deve retornar token quando API retorna string pura", async () => {
      const rawToken = "raw-jwt-token";
      const response = {
        ...jsonResponse(rawToken, 200),
        text: async () => rawToken,
      };
      fetchMock.mockResolvedValue(response);

      const token = await authService.login({ email: "teste@exemplo.com", senha: "senha123" });

      expect(token).toBe(rawToken);
    });

    it("deve lançar erro para 401/403 com mensagem específica", async () => {
      fetchMock.mockResolvedValue(jsonResponse({}, 401));

      await expect(authService.login({ email: "teste@exemplo.com", senha: "senha123" }))
        .rejects.toThrow("Email ou senha incorretos.");
    });

    it("deve lançar erro genérico para outros status de erro", async () => {
      fetchMock.mockResolvedValue(jsonResponse({ detail: "Erro servidor" }, 500));
      (mensagemErroHttp as jest.Mock).mockResolvedValue("Serviço indisponível");

      await expect(authService.login({ email: "teste@exemplo.com", senha: "senha123" }))
        .rejects.toThrow("Serviço indisponível");
      expect(mensagemErroHttp).toHaveBeenCalled();
    });

    it("deve lançar erro quando token não encontrado na resposta", async () => {
      fetchMock.mockResolvedValue(jsonResponse({ acesso: "concedido" }, 200));

      await expect(authService.login({ email: "teste@exemplo.com", senha: "senha123" }))
        .rejects.toThrow("não retornou o token esperado");
    });

    it("deve fazer trim do email antes de enviar", async () => {
      fetchMock.mockResolvedValue(jsonResponse({ token: "token" }, 200));

      await authService.login({ email: "  teste@exemplo.com  ", senha: "senha123" });

      const body = JSON.parse((fetchMock.mock.calls[0][1] as RequestInit).body as string);
      expect(body.email).toBe("teste@exemplo.com");
    });
  });

  describe("saveToken", () => {
    it("deve salvar token no localStorage quando persist true", () => {
      authService.saveToken("token-persistente", true);

      expect(localStorage.getItem("token")).toBe("token-persistente");
      expect(sessionStorage.getItem("token")).toBeNull();
    });

    it("deve salvar token no sessionStorage quando persist false", () => {
      authService.saveToken("token-sessao", false);

      expect(sessionStorage.getItem("token")).toBe("token-sessao");
      expect(localStorage.getItem("token")).toBeNull();
    });

    it("deve limpar ambos storages antes de salvar", () => {
      localStorage.setItem("token", "antigo");
      sessionStorage.setItem("token", "antigo-sessao");

      authService.saveToken("novo-token", false);

      expect(localStorage.getItem("token")).toBeNull();
      expect(sessionStorage.getItem("token")).toBe("novo-token");
    });

    it("não deve fazer nada no servidor (window undefined)", () => {
      const originalWindow = global.window;
      // @ts-ignore
      delete global.window;

      expect(() => authService.saveToken("token", true)).not.toThrow();

      global.window = originalWindow;
    });
  });

  describe("getToken", () => {
    it("deve retornar token do localStorage quando existe", () => {
      localStorage.setItem("token", "token-local");

      const token = authService.getToken();

      expect(token).toBe("token-local");
    });

    it("deve retornar token do sessionStorage quando localStorage vazio", () => {
      sessionStorage.setItem("token", "token-sessao");

      const token = authService.getToken();

      expect(token).toBe("token-sessao");
    });

    it("deve retornar null quando nenhum token existe", () => {
      const token = authService.getToken();

      expect(token).toBeNull();
    });

    it("deve priorizar localStorage sobre sessionStorage", () => {
      localStorage.setItem("token", "token-local");
      sessionStorage.setItem("token", "token-sessao");

      const token = authService.getToken();

      expect(token).toBe("token-local");
    });

    it("não deve lançar erro no servidor", () => {
      const originalWindow = global.window;
      // @ts-ignore
      delete global.window;

      const token = authService.getToken();

      expect(token).toBeNull();

      global.window = originalWindow;
    });
  });

  describe("obterUsuarioAtual", () => {
    it("deve retornar usuário quando token válido", async () => {
      const mockUser = { id: 1, nome: "João", email: "joao@exemplo.com", role: "PROFESSOR" };
      fetchMock.mockResolvedValue(jsonResponse(mockUser, 200));
      localStorage.setItem("token", "token-valido");

      const user = await authService.obterUsuarioAtual();

      expect(user).toEqual(mockUser);
      expect(fetchMock).toHaveBeenCalledWith("/api/backend/users/me", expect.objectContaining({
        headers: { Authorization: "Bearer token-valido" },
        cache: "no-store",
      }));
    });

    it("deve fazer requisição sem token quando não existe", async () => {
      const mockUser = { id: 1, nome: "João", email: "joao@exemplo.com", role: "PROFESSOR" };
      fetchMock.mockResolvedValue(jsonResponse(mockUser, 200));

      const user = await authService.obterUsuarioAtual();

      expect(user).toEqual(mockUser);
      expect(fetchMock).toHaveBeenCalledWith("/api/backend/users/me", expect.objectContaining({
        headers: {},
        cache: "no-store",
      }));
    });

    it("deve lançar erro quando role inválida", async () => {
      fetchMock.mockResolvedValue(jsonResponse({ id: 1, nome: "João", email: "joao@exemplo.com", role: "ADMIN" }, 200));
      localStorage.setItem("token", "token-valido");

      await expect(authService.obterUsuarioAtual()).rejects.toThrow("Não foi possível identificar seu perfil");
    });

    it("deve chamar mensagemErroHttp para erros HTTP", async () => {
      fetchMock.mockResolvedValue(jsonResponse({ detail: "Erro" }, 500));
      (mensagemErroHttp as jest.Mock).mockResolvedValue("Serviço indisponível");
      localStorage.setItem("token", "token-valido");

      await expect(authService.obterUsuarioAtual()).rejects.toThrow("Serviço indisponível");
    });
  });

  describe("logout", () => {
    it("deve limpar ambos os storages", () => {
      localStorage.setItem("token", "token-local");
      sessionStorage.setItem("token", "token-sessao");

      authService.logout();

      expect(localStorage.getItem("token")).toBeNull();
      expect(sessionStorage.getItem("token")).toBeNull();
    });

    it("não deve lançar erro no servidor", () => {
      const originalWindow = global.window;
      // @ts-ignore
      delete global.window;

      expect(() => authService.logout()).not.toThrow();

      global.window = originalWindow;
    });
  });
});