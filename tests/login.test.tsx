import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useRouter } from "next/navigation";
import { LoginForm } from "@/features/auth/components/LoginForm";

jest.mock("next/navigation", () => ({ useRouter: jest.fn() }));

const mockReplace = jest.fn();
const mockFetch = jest.fn();
const fetchOriginal = global.fetch;

function respostaJson(corpo: unknown, status = 200) {
  return { ok: status >= 200 && status < 300, status, text: async () => JSON.stringify(corpo), json: async () => corpo } as Response;
}

beforeEach(() => {
  jest.clearAllMocks();
  (useRouter as jest.Mock).mockReturnValue({ replace: mockReplace });
  global.fetch = mockFetch as typeof fetch;
  localStorage.clear();
  sessionStorage.clear();
});

afterEach(() => { global.fetch = fetchOriginal; });

describe("LoginForm", () => {
  it.each([["PROFESSOR", "/professor"], ["ALUNO", "/aluno/principal"]])("deve autenticar e direcionar perfil %s", async (perfil, rota) => {
    const user = userEvent.setup();
    mockFetch.mockResolvedValueOnce(respostaJson({ token: "token-teste" })).mockResolvedValueOnce(respostaJson({ role: perfil }));
    render(<LoginForm />);
    await user.type(screen.getByLabelText("E-mail"), "teste@example.com");
    await user.type(screen.getByLabelText("Senha"), "senha-ficticia");
    await user.click(screen.getByRole("button", { name: "Entrar" }));
    await waitFor(() => expect(mockReplace).toHaveBeenCalledWith(rota));
    expect(mockFetch).toHaveBeenNthCalledWith(1, "/api/backend/auth/login", expect.objectContaining({ method: "POST" }));
    expect(mockFetch).toHaveBeenNthCalledWith(2, "/api/backend/users/me", expect.objectContaining({ headers: { Authorization: "Bearer token-teste" } }));
  });

  it("deve mostrar erro de credenciais e permanecer na tela", async () => {
    const user = userEvent.setup();
    mockFetch.mockResolvedValueOnce(respostaJson({ title: "Unauthorized" }, 401));
    render(<LoginForm />);
    await user.type(screen.getByLabelText("E-mail"), "teste@example.com");
    await user.type(screen.getByLabelText("Senha"), "senha-incorreta");
    await user.click(screen.getByRole("button", { name: "Entrar" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Email ou senha incorretos.");
    expect(mockReplace).not.toHaveBeenCalled();
  });

  it("deve alternar a visibilidade da senha e lembrar acesso", async () => {
    const user = userEvent.setup();
    render(<LoginForm />);
    const senha = screen.getByLabelText("Senha");
    expect(senha).toHaveAttribute("type", "password");
    await user.click(screen.getByRole("button", { name: "Ver senha" }));
    expect(senha).toHaveAttribute("type", "text");
    await user.click(screen.getByRole("button", { name: "Ocultar senha" }));
    expect(senha).toHaveAttribute("type", "password");
    await user.click(screen.getByLabelText("Lembrar meu acesso"));
    mockFetch.mockResolvedValueOnce(respostaJson({ token: "token-persistente" })).mockResolvedValueOnce(respostaJson({ role: "ALUNO" }));
    await user.type(screen.getByLabelText("E-mail"), "teste@example.com");
    await user.type(senha, "senha-ficticia");
    await user.click(screen.getByRole("button", { name: "Entrar" }));
    await waitFor(() => expect(localStorage.getItem("token")).toBe("token-persistente"));
  });

  it("deve manter sessão vazia quando a consulta do perfil falha", async () => {
    const user = userEvent.setup();
    mockFetch.mockResolvedValueOnce(respostaJson({ token: "token-teste" })).mockResolvedValueOnce(respostaJson({ detail: "falha" }, 500));
    render(<LoginForm />);
    await user.type(screen.getByLabelText("E-mail"), "teste@example.com");
    await user.type(screen.getByLabelText("Senha"), "senha-ficticia");
    await user.click(screen.getByRole("button", { name: "Entrar" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("temporariamente indisponível");
    expect(localStorage.getItem("token")).toBeNull();
    expect(mockReplace).not.toHaveBeenCalled();
  });
});
