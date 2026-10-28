"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { authService } from "../services/auth.service";

// Define a tela inicial de acordo com o perfil do usuário autenticado
async function obterRotaInicial(): Promise<string> {
    try {
        const usuario = await authService.obterUsuarioAtual();
        return usuario.role === "PROFESSOR" ? "/professor" : "/aluno/principal";
    } catch {
        return "/aluno/principal";
    }
}

export function useLogin() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [lembrarAcesso, setLembrarAcesso] = useState(false);
    const [mostrarSenha, setMostrarSenha] = useState(false);
    const [carregando, setCarregando] = useState(false);
    const [erro, setErro] = useState("");

    async function handleLogin(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setErro("");
        setCarregando(true);

        try {
            const token = await authService.login({ email, senha });
            authService.saveToken(token, lembrarAcesso);
            router.push(await obterRotaInicial());
        } catch (err: unknown) {
            if (err instanceof TypeError && err.message.toLowerCase().includes("fetch")) {
                setErro("Erro de conexão (Failed to fetch). Verificar se o backend está rodando na porta 8080 e se o CORS está liberado.");
            } else if (err instanceof Error) {
                setErro(err.message);
            } else {
                setErro("Não foi possível realizar o login. Tente novamente.");
            }
        } finally {
            setCarregando(false);
        }
    }

    return {
        email,
        setEmail,
        senha,
        setSenha,
        lembrarAcesso,
        setLembrarAcesso,
        mostrarSenha,
        setMostrarSenha,
        carregando,
        erro,
        handleLogin,
    };
}
