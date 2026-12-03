import { authService } from "@/features/auth";
import { cancelarSolicitacao, listarMinhasSolicitacoes, registrarSolicitacao } from "@/features/solicitacoes/solicitacao.service";

const fetchMock = jest.fn();
const fetchOriginal = global.fetch;
beforeEach(() => {
  jest.clearAllMocks();
  localStorage.clear();
  authService.saveToken("token-falso", false);
  global.fetch = fetchMock as typeof fetch;
});
afterEach(() => { global.fetch = fetchOriginal; });

const jsonResponse = (body: unknown, status = 200) => ({ ok: status >= 200 && status < 300, status, json: async () => body, text: async () => JSON.stringify(body) }) as Response;

describe("serviço de solicitações", () => {
  it("deve enviar criação autenticada com JSON e retornar solicitação", async () => {
    const data = { id: 3, numero: "SOL-3", maquinaId: 7, tipo: "MECANICA", descricao: "Falha", prioridade: "ALTA", status: "EM_ANALISE", criadoEm: "2026-12-02T10:00:00" };
    fetchMock.mockResolvedValue(jsonResponse(data, 201));
    await expect(registrarSolicitacao({ maquinaId: 7, tipo: "MECANICA", descricao: "Falha", prioridade: "ALTA" })).resolves.toEqual(data);
    expect(fetchMock).toHaveBeenCalledWith("/api/backend/solicitacoes", expect.objectContaining({ method: "POST", headers: expect.objectContaining({ Authorization: "Bearer token-falso", "Content-Type": "application/json" }), body: JSON.stringify({ maquinaId: 7, tipo: "MECANICA", descricao: "Falha", prioridade: "ALTA" }) }));
  });
  it("deve tratar 404 como erro e não como lista vazia", async () => {
    fetchMock.mockResolvedValue(jsonResponse({ detail: "rota" }, 404));
    await expect(listarMinhasSolicitacoes()).rejects.toThrow(/não foi encontrado/i);
  });
  it("deve exibir mensagem específica quando sessão expira ao cancelar", async () => {
    fetchMock.mockResolvedValue(jsonResponse({}, 401));
    await expect(cancelarSolicitacao(3)).rejects.toThrow(/sessão expirou/i);
  });
});
