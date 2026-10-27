"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

export default function LoginPage() {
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
            const response = await fetch(`${API_BASE}/auth/login`, {
                method: "POST",
                                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, senha }),
            });

            if (!response.ok) {
                throw new Error("Falha na autenticação");
            }

            const data = await response.json();
            const token = data?.token ?? data?.accessToken;

            if (!token) {
                throw new Error("Token não retornado");
            }

            const storage = lembrarAcesso ? localStorage : sessionStorage;
            storage.setItem("token", token);

            router.push("/aluno/principal");
        } catch {
            setErro("Não foi possível realizar o login. Tente novamente");
        } finally {
            setCarregando(false);
        }
    }

    return (
        <main className="min-h-screen w-full bg-[url('/images/login_background.png')] bg-cover bg-center bg-no-repeat relative">
            <div className="min-h-screen w-full flex flex-col justify-between bg-gradient-to-b lg:bg-gradient-to-l from-[#3172AA] via-[#3172AA] via-40% to-[#FFFFFF]/60 relative overflow-x-hidden">
                {/* Header */}
                <header className="w-full flex justify-end items-center px-6 py-4 md:px-10 md:py-6 z-10">
                    <Image
                        src="/images/weg_passaporte_digital_logo_108x101.png"
                        alt="Logo do Sistema Passaporte Digital"
                        width={90}
                        height={85}
                        className="w-16 h-auto md:w-20 lg:w-[90px] object-contain drop-shadow"
                        priority
                    />
                </header>

                {/* Conteúdo Central */}
                <section className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-10 lg:px-12 py-6 flex flex-col lg:flex-row items-center justify-center lg:justify-between gap-8 lg:gap-12 z-10">
                    {/* Título e Identidade */}
                    <div className="flex-1 w-full max-w-xl flex flex-col items-center lg:items-start text-center lg:text-left relative">
                        {/* Efeito Eclipse Gradiente */}
                        <div className="absolute -left-10 sm:-left-20 -top-12 w-[320px] sm:w-[460px] lg:w-[620px] pointer-events-none -z-10 opacity-70">
                            <Image
                                src="/images/gradient_eclipse_1130x424.png"
                                alt=""
                                width={620}
                                height={232}
                                className="w-full h-auto object-contain"
                            />
                        </div>

                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#00579D] drop-shadow-[0px_4px_4px_rgba(0,0,0,0.25)] leading-tight">
                            Passaporte Digital de Máquinas
                        </h1>
                        <div className="mt-3 md:mt-4 w-24 md:w-36 h-1.5 bg-[#00579D] rounded-full drop-shadow-[0px_4px_4px_rgba(0,0,0,0.4)]" />
                    </div>

                    {/* Formulário de Login */}
                    <div className="w-full max-w-md sm:max-w-[440px] lg:max-w-[480px]">
                        <form
                            onSubmit={handleLogin}
                            className="w-full flex flex-col items-center rounded-3xl bg-[#E3EDFF]/80 backdrop-blur-md border border-white/40 shadow-2xl p-6 sm:p-8 md:p-10"
                        >
                            <div className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center">
                                <Image
                                    src="/images/user_icon_login_96x100.png"
                                    alt="Ícone de Usuário"
                                    width={80}
                                    height={84}
                                    className="w-full h-auto object-contain"
                                />
                            </div>

                            <h2 className="text-2xl md:text-3xl font-bold text-[#000000] mt-2 text-center">
                                Bem vindo(a)!
                            </h2>
                            <p className="text-sm md:text-base text-[#626466] mt-1 text-center">
                                Faça login para continuar
                            </p>

                            {/* Campo E-mail */}
                            <div className="w-full mt-6">
                                <label
                                    htmlFor="email"
                                    className="block text-sm md:text-base font-semibold text-gray-800 mb-1.5"
                                >
                                    E-mail
                                </label>
                                <div className="relative flex items-center">
                                    <span className="absolute left-3.5 flex items-center pointer-events-none">
                                        <Image
                                            src="/images/email_icon_24x24.png"
                                            alt=""
                                            width={20}
                                            height={20}
                                            className="w-5 h-5 object-contain opacity-80"
                                        />
                                    </span>
                                    <input
                                        id="email"
                                        type="email"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Digite seu e-mail"
                                        className="w-full h-12 md:h-14 bg-white text-base text-gray-700 pl-11 pr-4 rounded-xl border border-[#00579D] focus:outline-none focus:ring-2 focus:ring-[#00579D] transition-all"
                                    />
                                </div>
                            </div>

                            {/* Campo Senha */}
                            <div className="w-full mt-4">
                                <label
                                    htmlFor="senha"
                                    className="block text-sm md:text-base font-semibold text-gray-800 mb-1.5"
                                >
                                    Senha
                                </label>
                                <div className="relative flex items-center">
                                    <span className="absolute left-3.5 flex items-center pointer-events-none">
                                        <Image
                                            src="/images/lock_password_icon_24x24.png"
                                            alt=""
                                            width={20}
                                            height={20}
                                            className="w-5 h-5 object-contain opacity-80"
                                        />
                                    </span>
                                    <input
                                        id="senha"
                                        type={mostrarSenha ? "text" : "password"}
                                        required
                                        value={senha}
                                        onChange={(e) => setSenha(e.target.value)}
                                        placeholder="Digite sua senha"
                                        className="w-full h-12 md:h-14 bg-white text-base text-gray-700 pl-11 pr-11 rounded-xl border border-[#00579D] focus:outline-none focus:ring-2 focus:ring-[#00579D] transition-all"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setMostrarSenha((v) => !v)}
                                        aria-label={mostrarSenha ? "Ocultar senha" : "Ver senha"}
                                        className="absolute right-3 p-1.5 text-gray-500 hover:text-gray-700 focus:outline-none cursor-pointer"
                                    >
                                        <Image
                                            src="/images/eye_icon_27x19.png"
                                            alt=""
                                            width={22}
                                            height={16}
                                            className="w-5 h-auto object-contain"
                                        />
                                    </button>
                                </div>
                            </div>

                            {/* Lembrar Acesso & Esqueci Minha Senha */}
                            <div className="w-full flex items-center justify-between gap-2 mt-4 flex-wrap">
                                <label className="flex items-center gap-2 cursor-pointer select-none">
                                    <input
                                        type="checkbox"
                                        checked={lembrarAcesso}
                                        onChange={(e) => setLembrarAcesso(e.target.checked)}
                                        className="appearance-none w-5 h-5 bg-white border border-[#00579D] rounded checkbox-personalizado shrink-0 cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#00579D]"
                                    />
                                    <span className="text-xs md:text-sm text-[#626466]">
                                        Lembrar meu acesso
                                    </span>
                                </label>

                                <Link
                                    href="#"
                                    className="text-xs md:text-sm font-medium text-[#00579D] hover:underline"
                                >
                                    Esqueci minha senha
                                </Link>
                            </div>

                            {/* Mensagem de Erro */}
                            {erro && (
                                <p className="w-full text-xs md:text-sm text-red-600 font-medium text-center mt-3 bg-red-50 py-1.5 px-3 rounded-lg border border-red-200">
                                    {erro}
                                </p>
                            )}

                            {/* Botão Entrar */}
                            <button
                                type="submit"
                                disabled={carregando}
                                className="w-full h-12 md:h-14 bg-[#00579D] text-white font-bold text-lg md:text-xl rounded-xl mt-6 shadow-md hover:bg-white hover:text-[#00579D] hover:border hover:border-[#00579D] active:scale-[0.99] transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                {carregando ? "Entrando..." : "Entrar"}
                            </button>
                        </form>
                    </div>
                </section>

                {/* Footer */}
                <footer className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-4 md:px-10 md:py-6 z-10">
                    <div className="flex items-center gap-6">
                        <Image
                            src="/images/white_senai_logo_124x32.png"
                            alt="Logo do SENAI"
                            width={124}
                            height={32}
                            className="w-24 md:w-28 h-auto object-contain shrink-0 drop-shadow"
                        />
                        <Image
                            src="/images/white_weg_logo_62x43.png"
                            alt="Logo da WEG"
                            width={62}
                            height={43}
                            className="w-12 md:w-14 h-auto object-contain shrink-0 drop-shadow"
                        />
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs md:text-sm text-white/90">
                        <Link href="#" className="hover:underline">Central de Ajuda</Link>
                        <span>•</span>
                        <Link href="#" className="hover:underline">Política de Privacidade</Link>
                        <span>•</span>
                        <Link href="#" className="hover:underline">Contato</Link>
                    </div>
                </footer>
            </div>
        </main>
    );
}
