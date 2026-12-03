import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TelaCadastroMaquina from "@/app/(professor)/professor/maquinas/cadastro/page";
import { maquinaService } from "@/app/(professor)/professor/maquinas/cadastro/maquinaService";

jest.mock("@/app/(professor)/professor/maquinas/cadastro/maquinaService", () => ({ maquinaService: { cadastrarMaquina: jest.fn(), uploadImagem: jest.fn() } }));
const mockService = jest.mocked(maquinaService);
beforeEach(() => jest.clearAllMocks());

describe("cadastro de máquina", () => {
  it("deve cadastrar os campos preenchidos e mostrar confirmação", async () => {
    const user = userEvent.setup();
    mockService.cadastrarMaquina.mockResolvedValue({ id: 2, codigo: "MAQ-02", nome: "Torno teste", descricao: null, status: "ATIVA", urlFoto: null });
    render(<TelaCadastroMaquina />);
    await user.type(screen.getByLabelText("Máquina"), "Torno teste");
    await user.type(screen.getByLabelText("Descrição"), "Máquina fictícia para teste");
    await user.click(screen.getByRole("button", { name: /Registrar máquina/ }));
    expect(await screen.findByRole("dialog")).toHaveTextContent("Máquina registrada com sucesso");
    expect(mockService.cadastrarMaquina).toHaveBeenCalledWith({ nome: "Torno teste", descricao: "Máquina fictícia para teste", urlFoto: undefined });
  });
  it("deve recusar arquivo incompatível e permitir fechar o aviso", async () => {
    const user = userEvent.setup();
    render(<TelaCadastroMaquina />);
    const input = document.querySelector("#arquivo") as HTMLInputElement;
    fireEvent.change(input, { target: { files: [new File(["texto"], "arquivo.txt", { type: "text/plain" })] } });
    expect(await screen.findByRole("alertdialog")).toHaveTextContent("Arquivo inválido");
    await user.click(screen.getByRole("button", { name: "Voltar" }));
    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
    expect(mockService.uploadImagem).not.toHaveBeenCalled();
  });
  it("deve enviar arquivo de imagem aceito e confirmar o anexo", async () => {
    const user = userEvent.setup();
    mockService.uploadImagem.mockResolvedValue("https://imagens.test/maquina.png");
    render(<TelaCadastroMaquina />);
    const input = document.querySelector("#arquivo") as HTMLInputElement;
    await user.upload(input, new File(["png"], "maquina.png", { type: "image/png" }));
    expect(await screen.findByRole("status")).toHaveTextContent("Imagem anexada com sucesso");
    expect(mockService.uploadImagem).toHaveBeenCalledWith(expect.objectContaining({ name: "maquina.png" }));
  });
});
