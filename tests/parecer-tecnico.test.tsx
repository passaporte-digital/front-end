import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ParecerTecnicoPage from "@/app/(professor)/professor/parecerTecnico/page";
import { solicitacoesService } from "@/app/(professor)/professor/solicitacoes/solicitacoesService";

jest.mock("@/app/(professor)/professor/solicitacoes/solicitacoesService", () => ({ solicitacoesService: { listarSolicitacoes: jest.fn(), listarAtendimentos: jest.fn(), encaminhar: jest.fn() } }));
jest.mock("@/features/auth", () => ({ authService: { getToken: () => "token-falso" } }));
const mockService = jest.mocked(solicitacoesService);
const mockFetch = jest.fn();
const fetchOriginal = global.fetch;
beforeEach(() => { jest.clearAllMocks(); mockService.listarSolicitacoes.mockResolvedValue([{ id: 4, numero: "SOL-4", maquinaId: 2, tipo: "MECANICA", descricao: "Ruído no eixo", prioridade: "ALTA", status: "EM_MANUTENCAO", criadoEm: "2026-12-01T10:00:00" }]); mockService.listarAtendimentos.mockResolvedValue([]); global.fetch = mockFetch as typeof fetch; });
afterEach(() => { global.fetch = fetchOriginal; jest.useRealTimers(); });

async function selecionarSolicitacao(user: ReturnType<typeof userEvent.setup>) {
  await user.click(screen.getByRole("button", { name: /Escolha uma solicitação/ }));
  await user.click(await screen.findByRole("button", { name: /Ruído no eixo/ }));
}

describe("formulário de parecer técnico", () => {
  it("deve bloquear envio até preencher campos obrigatórios", async () => {
    render(<ParecerTecnicoPage />);
    await waitFor(() => expect(mockService.listarSolicitacoes).toHaveBeenCalled());
    fireEvent.submit(screen.getByRole("button", { name: "Concluir parecer" }).closest("form") as HTMLFormElement);
    expect(screen.getByRole("status")).toHaveTextContent("Escolha uma solicitação");
    expect(mockFetch).not.toHaveBeenCalled();
  });
  it("deve selecionar solicitação, enviar parecer e gerar data local no payload", async () => {
    const user = userEvent.setup();
    mockFetch.mockResolvedValue({ ok: true, status: 201, text: async () => "" });
    render(<ParecerTecnicoPage />);
    await waitFor(() => expect(mockService.listarSolicitacoes).toHaveBeenCalled());
    await selecionarSolicitacao(user);
    await user.type(screen.getByPlaceholderText("Diagnóstico técnico do problema identificado..."), "Falha no eixo");
    await user.type(screen.getByPlaceholderText("O que foi feito para corrigir..."), "Ajuste do eixo");
    await user.type(screen.getByPlaceholderText("Recomendações pra evitar recorrência..."), "Inspecionar mensalmente");
    await user.selectOptions(screen.getByRole("combobox"), "OPERANDO");
    const inicioEnvio = Date.now();
    await user.click(screen.getByRole("button", { name: "Concluir parecer" }));
    expect(await screen.findByRole("dialog", { name: /Parecer enviado com sucesso/ })).toHaveTextContent("Parecer enviado com sucesso");
    const [url, options] = mockFetch.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("/api/backend/atendimentos");
    expect(options.method).toBe("POST");
    const payload = JSON.parse(String(options.body));
    expect(payload.dataFim).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/);
    expect(Date.parse(payload.dataFim)).toBeGreaterThanOrEqual(inicioEnvio - 1000);
    expect(Date.parse(payload.dataFim)).toBeLessThanOrEqual(Date.now() + 1000);
    expect(payload.dataFim).not.toContain("Z");
    expect(payload.status).toBe("CONCLUIDO");
  });
  it("deve exibir o erro de validação quando a API rejeitar o parecer", async () => {
    const user = userEvent.setup();
    mockFetch.mockResolvedValue({ ok: false, status: 400, text: async () => JSON.stringify({ detail: "Dados inválidos" }) });
    render(<ParecerTecnicoPage />);
    await waitFor(() => expect(mockService.listarSolicitacoes).toHaveBeenCalled());
    await selecionarSolicitacao(user);
    await user.type(screen.getByPlaceholderText("Diagnóstico técnico do problema identificado..."), "Falha no eixo");
    await user.type(screen.getByPlaceholderText("O que foi feito para corrigir..."), "Ajuste do eixo");
    await user.type(screen.getByPlaceholderText("Recomendações pra evitar recorrência..."), "Inspecionar mensalmente");
    await user.click(screen.getByRole("button", { name: "Concluir parecer" }));
    expect(await screen.findByRole("status")).toHaveTextContent("Dados inválidos");
  });
});
