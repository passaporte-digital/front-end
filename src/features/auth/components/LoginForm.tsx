"use client";

import Image from "next/image";
import Link from "next/link";
import { useLogin } from "../hooks/useLogin";

export function LoginForm() {
    const {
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
    } = useLogin();

    return (
        <div className="w-full max-w-md sm:max-w-[440px] lg:max-w-[480px]">
            <form
                onSubmit={handleLogin}
                className="w-full flex flex-col items-center rounded-3xl bg-[#E3EDFF]/80 backdrop-blur-md border border-white/40 shadow-2xl p-6 sm:p-8 md:p-10"
            >
                {/* Ícone de Usuário */}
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
                    <p role="alert" className="w-full text-xs md:text-sm text-red-600 font-medium text-center mt-3 bg-red-50 py-1.5 px-3 rounded-lg border border-red-200">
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
    );
}
