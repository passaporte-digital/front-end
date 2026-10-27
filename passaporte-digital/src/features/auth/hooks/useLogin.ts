"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { authService } from "../services/auth.service";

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
            router.push("/aluno/principal");
        } catch {
            setErro("Não foi possível realizar o login. Tente novamente");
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
