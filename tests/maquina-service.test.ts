import { maquinaService } from "@/features/maquinas/services/maquina-service";
import { authService } from "@/features/auth";

const fetchMock = jest.fn();
const fetchOriginal = global.fetch;

beforeEach(() => {
  jest.clearAllMocks();
  localStorage.clear();
  sessionStorage.clear();
  global.fetch = fetchMock as typeof fetch;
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

describe("maquinaService", () => {
  it("deve listar máquinas autenticadas com token válido", async () => {
    const mockMachines = [
      { id: 1, codigo: "MAQ-001", nome: "Torno CNC", descricao: "Torno de precisão", status: "ATIVA", urlFoto: null },
      { id: 2, codigo: "MAQ-002", nome: "Fresa", descricao: "Fresa horizontal", status: "EM_MANUTENCAO", urlFoto: "foto.jpg" },
    ];

    fetchMock.mockResolvedValue(jsonResponse(mockMachines));
    authService.saveToken("token-valido", false);

    const result = await maquinaService.listarMaquinas();

    expect(result).toEqual(mockMachines);
    expect(fetchMock).toHaveBeenCalledWith("/api/backend/maquinas", expect.objectContaining({
      method: "GET",
      headers: expect.objectContaining({ Authorization: "Bearer token-valido" }),
    }));
  });

  it("deve lançar erro quando token não existe", async () => {
    authService.saveToken("", false);

    await expect(maquinaService.listarMaquinas()).rejects.toThrow("Sua sessão não foi encontrada");
  });

  it("deve lançar erro específico para 401 (sessão expirada)", async () => {
    fetchMock.mockResolvedValue(jsonResponse({}, 401));
    authService.saveToken("token-valido", false);

    await expect(maquinaService.listarMaquinas()).rejects.toThrow("Sua sessão expirou");
  });

  it("deve lançar erro específico para 403 (sem permissão)", async () => {
    fetchMock.mockResolvedValue(jsonResponse({}, 403));
    authService.saveToken("token-valido", false);

    await expect(maquinaService.listarMaquinas()).rejects.toThrow("não tem permissão");
  });

  it("deve lançar erro genérico para outros códigos de erro", async () => {
    fetchMock.mockResolvedValue(jsonResponse({ message: "Erro interno" }, 500));
    authService.saveToken("token-valido", false);

    await expect(maquinaService.listarMaquinas()).rejects.toThrow("Não foi possível carregar as máquinas");
  });

  it("deve lançar erro quando resposta não é array", async () => {
    fetchMock.mockResolvedValue(jsonResponse({ id: 1 }));
    authService.saveToken("token-valido", false);

    await expect(maquinaService.listarMaquinas()).rejects.toThrow("formato inesperado");
  });
});