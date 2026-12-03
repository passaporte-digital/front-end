import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SolicitacoesPage from "@/app/(professor)/professor/solicitacoes/page";
import { solicitacoesService } from "@/app/(professor)/professor/solicitacoes/solicitacoesService";

jest.mock("@/app/(professor)/professor/solicitacoes/solicitacoesService", () => ({ solicitacoesService: { listarSolicitacoes: jest.fn(), listarAtendimentos: jest.fn(), encaminhar: jest.fn() } }));
const mockService = jest.mocked(solicitacoesService);
const row = (id: number, status = "EM_ANALISE") => ({ id, numero: `SOL-${id}`, maquinaId: 1, tipo: "MECANICA", descricao: `Descrição ${id}`, prioridade: "ALTA", status, criadoEm: `2026-11-${String(id).padStart(2,"0")}T09:00:00` });
beforeEach(() => { jest.clearAllMocks(); mockService.listarSolicitacoes.mockResolvedValue([row(1)]); mockService.listarAtendimentos.mockResolvedValue([]); });

describe("listagem do professor", () => {
  it("deve carregar solicitações ativas e ocultar as concluídas", async () => {
    mockService.listarSolicitacoes.mockResolvedValue([row(1), row(2,"CONCLUIDO")]);
    render(<SolicitacoesPage />);
    expect(await screen.findByText("Descrição 1")).toBeInTheDocument();
    expect(screen.queryByText("Descrição 2")).not.toBeInTheDocument();
  });
  it("deve avisar sobre falha, permitir nova tentativa e recuperar a lista", async () => {
    const user = userEvent.setup();
    mockService.listarSolicitacoes.mockRejectedValueOnce(new Error("Falha de conexão")).mockResolvedValueOnce([row(3)]);
    render(<SolicitacoesPage />);
    expect(await screen.findByRole("alert")).toHaveTextContent("Falha de conexão");
    await user.click(screen.getByRole("button", { name: "Tentar novamente" }));
    expect(await screen.findByText("Descrição 3")).toBeInTheDocument();
    await waitFor(() => expect(mockService.listarSolicitacoes).toHaveBeenCalledTimes(2));
  });
  it("deve apresentar estado vazio quando não há registros", async () => {
    mockService.listarSolicitacoes.mockResolvedValue([]);
    render(<SolicitacoesPage />);
    expect(await screen.findByText("Nenhuma solicitação no momento")).toBeInTheDocument();
  });
});
