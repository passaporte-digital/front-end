import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import MinhasSolicitacoesPage from "@/app/(aluno)/aluno/minhas-solicitacoes/page";
import { cancelarSolicitacao, listarAnexosSolicitacao, listarMinhasSolicitacoes } from "@/features/solicitacoes";

jest.mock("@/features/solicitacoes", () => ({ listarMinhasSolicitacoes: jest.fn(), listarAnexosSolicitacao: jest.fn(), cancelarSolicitacao: jest.fn() }));
const mockListar = jest.mocked(listarMinhasSolicitacoes);
const mockAnexos = jest.mocked(listarAnexosSolicitacao);
const mockCancelar = jest.mocked(cancelarSolicitacao);
const item = (id: number, status = "EM_ANALISE") => ({ id, numero: `SOL-${id}`, maquinaId: 3, nomeMaquina: "Fresadora de teste", tipo: "MECANICA", descricao: `Falha fictícia ${id}`, prioridade: "ALTA", status, criadoEm: `2026-11-${String(id).padStart(2,"0")}T09:00:00` });
beforeEach(() => { jest.clearAllMocks(); mockListar.mockResolvedValue([item(1)]); mockAnexos.mockResolvedValue([]); });

describe("tela Minhas solicitações", () => {
  it("deve mostrar carregamento e depois a solicitação recebida", async () => {
    render(<MinhasSolicitacoesPage />);
    expect(screen.getByRole("status")).toHaveTextContent("Carregando");
    expect(await screen.findByText("Falha fictícia 1")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Abrir detalhes da solicitação SOL-1/ })).toHaveTextContent("Em Análise");
  });
  it("deve mostrar estado vazio quando a API não retorna solicitações", async () => {
    mockListar.mockResolvedValue([]);
    render(<MinhasSolicitacoesPage />);
    expect(await screen.findByText("Nenhuma solicitação encontrada")).toBeInTheDocument();
  });
  it("deve filtrar por busca e tipo, e paginar os resultados", async () => {
    const user = userEvent.setup();
    mockListar.mockResolvedValue(Array.from({length: 7},(_,i)=>item(i+1)));
    render(<MinhasSolicitacoesPage />);
    await screen.findByText("Falha fictícia 7");
    await user.type(screen.getByPlaceholderText("Buscar solicitação..."), "SOL-2");
    expect(screen.getByText("Falha fictícia 2")).toBeInTheDocument();
    expect(screen.queryByText("Falha fictícia 1")).not.toBeInTheDocument();
    await user.clear(screen.getByPlaceholderText("Buscar solicitação..."));
    await user.selectOptions(screen.getByRole("combobox"), "MECANICA");
    expect(screen.getByText("Falha fictícia 7")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Próxima página" }));
    expect(screen.getByText("Falha fictícia 1")).toBeInTheDocument();
    expect(screen.queryByText("Falha fictícia 7")).not.toBeInTheDocument();
  });
  it("deve abrir detalhes e atualizar status após cancelamento bem-sucedido", async () => {
    const user = userEvent.setup();
    mockCancelar.mockResolvedValue(item(1,"CANCELADA"));
    render(<MinhasSolicitacoesPage />);
    await user.click(await screen.findByRole("button", { name: /Abrir detalhes da solicitação SOL-1/ }));
    expect(await screen.findByRole("dialog")).toHaveTextContent("Fresadora de teste");
    await user.click(screen.getByRole("button", { name: "Cancelar Solicitação" }));
    await waitFor(() => expect(mockCancelar).toHaveBeenCalledWith(1));
    expect(screen.queryByRole("button", { name: "Cancelar Solicitação" })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Abrir detalhes da solicitação SOL-1/ })).toHaveTextContent("Cancelada");
  });
  it("deve exibir erro de cancelamento e manter a solicitação aberta", async () => {
    const user = userEvent.setup();
    mockCancelar.mockRejectedValue(new Error("Você não tem permissão para cancelar"));
    render(<MinhasSolicitacoesPage />);
    await user.click(await screen.findByRole("button", { name: /Abrir detalhes da solicitação SOL-1/ }));
    await user.click(screen.getByRole("button", { name: "Cancelar Solicitação" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("não tem permissão");
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });
});
