import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import RegistrarSolicitacaoPage from "@/app/(aluno)/aluno/registrar-solicitacao/page";
import { registrarSolicitacao } from "@/features/solicitacoes";

jest.mock("@/features/auth", () => ({ authService: { getToken: () => "token-falso" } }));
jest.mock("@/features/solicitacoes", () => ({ registrarSolicitacao: jest.fn() }));
const mockFetch = jest.fn();
const fetchOriginal = global.fetch;
const mockRegistrar = jest.mocked(registrarSolicitacao);

beforeEach(() => {
  jest.clearAllMocks();
  global.fetch = mockFetch as typeof fetch;
  mockFetch.mockResolvedValue({ ok: true, status: 200, json: async () => [{ id: 7, codigo: "TOR-07", nome: "Torno de teste" }] });
});
afterEach(() => { global.fetch = fetchOriginal; });

describe("formulário de solicitação do aluno", () => {
  it("deve carregar máquinas e habilitar o registro", async () => {
    render(<RegistrarSolicitacaoPage />);
    expect(await screen.findByRole("option", { name: /TOR-07.*Torno de teste/ })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Registrar solicitação/ })).toBeEnabled();
  });

  it("deve impedir o envio enquanto os campos obrigatórios estão vazios", async () => {
    render(<RegistrarSolicitacaoPage />);
    await screen.findByRole("option", { name: /TOR-07/ });
    const form = screen.getByRole("button", { name: /Registrar solicitação/ }).closest("form");
    expect(form).not.toBeNull();
    expect((form as HTMLFormElement).checkValidity()).toBe(false);
    expect(mockRegistrar).not.toHaveBeenCalled();
  });

  it("deve enviar os dados preenchidos e limpar o formulário após sucesso", async () => {
    const user = userEvent.setup();
    mockRegistrar.mockResolvedValue({ id: 12, numero: "SOL-12", maquinaId: 7, tipo: "MECANICA", descricao: "Ruído no eixo", prioridade: "ALTA", status: "EM_ANALISE", criadoEm: "2026-12-02T10:00:00" });
    render(<RegistrarSolicitacaoPage />);
    await screen.findByRole("option", { name: /TOR-07/ });
    await user.selectOptions(screen.getByLabelText("Máquina"), "7");
    await user.selectOptions(screen.getByLabelText(/Categoria Técnica/), "MECANICA");
    await user.type(screen.getByPlaceholderText("Descreva detalhadamente o que ocorreu..."), "Ruído no eixo");
    await user.selectOptions(screen.getByLabelText("Prioridade"), "ALTA");
    await user.click(screen.getByRole("button", { name: /Registrar solicitação/ }));
    expect(await screen.findByRole("status")).toHaveTextContent("SOL-12 registrada com sucesso");
    expect(mockRegistrar).toHaveBeenCalledWith({ maquinaId: 7, tipo: "MECANICA", descricao: "Ruído no eixo", prioridade: "ALTA" });
    expect(screen.getByPlaceholderText("Descreva detalhadamente o que ocorreu...")).toHaveValue("");
  });

  it("deve recusar arquivo com tipo não permitido", async () => {
    const user = userEvent.setup();
    render(<RegistrarSolicitacaoPage />);
    const input = document.querySelector('input[type="file"]') as HTMLInputElement;
    fireEvent.change(input, { target: { files: [new File(["texto"], "arquivo.txt", { type: "text/plain" })] } });
    expect(await screen.findByRole("alert")).toHaveTextContent("JPG, PNG ou PDF de até 10 MB");
    expect(screen.queryByText("arquivo.txt")).not.toBeInTheDocument();
  });

  it("deve informar falha ao carregar máquinas", async () => {
    mockFetch.mockResolvedValue({ ok: false, status: 503, json: async () => ({ detail: "segredo interno" }) });
    render(<RegistrarSolicitacaoPage />);
    expect(await screen.findByRole("alert")).toHaveTextContent("temporariamente indisponível");
    expect(screen.getByRole("alert")).not.toHaveTextContent("segredo interno");
  });

  it("deve aceitar arquivo de imagem e avisar que evidências ainda não podem ser enviadas", async () => {
    const user = userEvent.setup();
    render(<RegistrarSolicitacaoPage />);
    const input = document.querySelector('input[type="file"]') as HTMLInputElement;
    await user.upload(input, new File(["png"], "foto.png", { type: "image/png" }));
    expect(await screen.findByText("foto.png")).toBeInTheDocument();
    await user.selectOptions(screen.getByLabelText("Máquina"), "7");
    await user.selectOptions(screen.getByLabelText(/Categoria Técnica/), "MECANICA");
    await user.type(screen.getByPlaceholderText("Descreva detalhadamente o que ocorreu..."), "Ruído no eixo");
    await user.selectOptions(screen.getByLabelText("Prioridade"), "ALTA");
    await user.click(screen.getByRole("button", { name: /Registrar solicitação/ }));
    expect(await screen.findByRole("alert")).toHaveTextContent("envio de evidências ainda não está disponível");
  });
});
