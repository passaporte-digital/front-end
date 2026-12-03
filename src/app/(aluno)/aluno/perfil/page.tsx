"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { authService } from "@/features/auth";
import type { UsuarioAtual } from "@/features/auth/types/auth.types";

export default function PerfilAlunoPage(){
    const [usuario, setUsuario] = useState<UsuarioAtual | null>(null);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");

    useEffect(() => {
        async function carregarUsuario() {
            try {
                const dados = await authService.obterUsuarioAtual();
                setUsuario(dados);
            } catch (error) {
                console.error("Erro ao carregar perfil:", error);
                setErro("Não foi possível carregar seus dados.");
            } finally {
                setCarregando(false);
            }
        }

        carregarUsuario();
    }, []);
    
    return(
        <main className="relative isolate min-h-screen">
            <div className="
                absolute
                top-0
                left-1/2
                -translate-x-1/2
                w-screen
                h-[900px]
                z-0
                pointer-events-none
                bg-[linear-gradient(to_bottom,transparent_36%,#005EB8_83%,#005EB8_100%)]
                bg-no-repeat
            " />
            <header className="relative z-10">
                <div className="bg-[#C0D7FF] flex mx-auto gap-3 p-4 rounded-2xl shadow-[0px_4px_4px_0px_rgba(0,0,0,0.5)] -ml-3 -mr-3 -mt-3">
                    <Image
                        src="/images/user_without_moldure.png"
                        width={44}
                        height={44}
                        alt="User icon"
                        className="shrink-0 object-contain"
                    />
                    <div>
                        <p className="text-2xl text-[#000000] font-bold">Meu Perfil</p>
                        <p className="text-base text-[#000000] ">Vizualize e gerencie suas informações pessoais</p>
                    </div>
                </div>
            </header>
            <section className="relative z-10">
                <div className="flex mx-auto bg-white border border-[#626466] rounded-lg mt-7 mx-auto -ml-3 -mr-3 shadow-[0px_2px_4px_0px_rgba(0,0,0,0.5)]">
                    <div className="border-r border-[#626466] w-[480px]">
                        <div className="flex justify-center">
                            <Image
                                src={usuario?.urlFoto || "/images/user_blank_profile_picture.png"}
                                width={135}
                                height={135}
                                alt="Foto em branco"
                                className="shrink-0 object-contain bg-[#E3EDFF] rounded-full p-2 mt-10"
                            />
                            <Image
                                src="/images/camera_icon.png"
                                width={32}
                                height={32}
                                alt="Foto em branco"
                                className="shrink-0 object-contain bg-white rounded-full p-1 border border-[#626466] absolute top-34 left-64"
                            />
                        </div>
                        
                        <p className="text-[#005594] font-bold text-2xl text-center mt-5">{usuario?.nome ?? "Carregando..."}</p>
                        <p className="text-[#005594] text-base text-center mt-2">{!usuario ? "Carregando..." : usuario.role === "ALUNO" ? "Aluno(a)" : "Professor(a)"}</p>

                        <div className="bg-[#E3EDFF] rounded-xl p-3 ml-5 mr-5 mt-12 mb-12 shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]">
                            <div className="flex p-2 gap-5">
                                <Image
                                    src="/images/blue_email_icon.png"
                                    width={24}
                                    height={24}
                                    alt="Icone de email"
                                />
                                <p className="text-black text-base">{usuario?.email ?? "Carregando..."}</p>
                            </div>
                            <div className="flex p-2 gap-5">
                                <Image
                                    src="/images/blue_company_icon.png"
                                    width={24}
                                    height={24}
                                    alt="Icone de empresa"
                                />
                                <p className="text-black text-base">SENAI - CentroWeg</p>
                            </div>
                            <div className="flex p-2 gap-5">
                                <Image
                                    src="/images/blue_calendar_icon.png"
                                    width={24}
                                    height={24}
                                    alt="Icone de calendário"
                                />
                                <p className="text-black text-base">Cadastrado desde {" "} {usuario?.criadoEm ? new Date(`${usuario.criadoEm}T00:00:00`).toLocaleDateString("pt-BR") : "Carregando..."}</p>
                            </div>
                        </div>
                    </div>
                    <div className="p-5 flex-1">
                        <p className="text-[#005594] text-3xl font-extrabold mb-5">Informações Pessoais</p>

                        <p className="text-black text-base font-medium">Nome completo</p>
                        <div className="border border-[#005594] rounded-xl pl-5 pr-3 pt-3 pb-3 mx-auto mb-6.5">
                            <p className="text-black text-base">{usuario?.nome ?? "Carregando..."}</p>
                        </div>

                        <p className="text-black text-base font-medium">E-mail institucional</p>
                        <div className="border border-[#005594] rounded-xl pl-5 pr-3 pt-3 pb-3 mx-auto mb-6.5">
                            <p className="text-black text-base">{usuario?.email ?? "Carregando..."}</p>
                        </div>
                        
                        <p className="text-black text-base font-medium">Cargo / Função</p>
                        <div className="border border-[#005594] rounded-xl pl-5 pr-3 pt-3 pb-3 mx-auto mb-6.5">
                            <p className="text-black text-base">{!usuario ? "Carregando..." : usuario.role === "ALUNO" ? "Aluno(a)" : "Professor(a)"}</p>
                        </div>

                        <p className="text-black text-base font-medium">Unidade</p>
                        <div className="border border-[#005594] rounded-xl pl-5 pr-3 pt-3 pb-3 mx-auto mb-6.5">
                            <p className="text-black text-base">SENAI - CentroWeg</p>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}