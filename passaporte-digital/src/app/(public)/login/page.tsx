"use client";

import Link from "next/link";
import { useState, type FormEvent} from "react";

export default function LoginPage(){
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [lembrarAcesso, setLembrarAcesso] = useState(false);
    const [mostrarSenha, setMostrarSenha] = useState(false);

    const [carregando, setCarregando] = useState(false);
    const [erro, setErro] = useState("");

    //FUNÇÃO EXECUTADA AO ENVIAR O FORMULÁRIO
    async function handleLogin(event: FormEvent<HTMLFormElement>){
        event.preventDefault();

        setErro("");

        // TODO: validar email e senha

        setCarregando(true);

        try{
            // TODO: enviar email e senha para a API Java
            // TODO: tratar a resposta da API
            // TODO: redirecionar o usuário após o login
            // TODO: tratar erros de autenticação

            console.log({
                email,
                senha,
                lembrarAcesso,
            });
        }catch{
            setErro("Não foi possível realizar o login. Tente novamente");
        }finally{
            setCarregando(false);
        }
    }

    return(
        <main className="min-h-screen bg-[url('/images/login_background.png')]">
            <div className="min-h-screen flex flex-col bg-gradient-to-l from-[#3172AA] via-[#3172AA] via-30% to-[#FFFFFF]/50">
                <header className="flex">
                    <img 
                        src="/images/weg_passaporte_digital_logo_108x101.png" 
                        alt="Logo do Sistema Passaporte Digital"
                        className="ml-auto p-5"
                    />
                </header>
                <section className="flex flex-col items-left mt-30">
                    <img 
                        src="/images/gradient_eclipse_1130x424.png"
                        alt="Eclipse Gradiente de Fundo"
                        className="absolute left-0 top-[45%] -translate-y-1/2"
                    />
                    <div className="relative pl-15">
                        <p className="text-[96px] font-bold text-[#00579D]">Passaporte Digital</p>
                        <p className="text-[96px] font-bold text-[#00579D]">de Máquinas</p>
                    </div>
                    
                </section>
                <footer className="mt-auto flex justify-between">
                    <div className="flex items-center p-5 gap-8">
                        <img
                            src="/images/white_senai_logo_124x32.png"
                            alt="Logo do SENAI"
                            className="w-[124px] h-[32px] object-contain shrink-0"
                        />
                        <img
                            src="/images/white_weg_logo_62x43.png"
                            alt="Logo da WEG"
                            className="w-[62px] h-[43px] object-contain shrink-0"
                        />
                    </div>
                    <div className="flex mt-auto p-2 gap-3 pr-5">
                        <Link href="#" className="text-[16px] text-white">Central de Ajuda</Link>
                        <Link href="#" className="text-[16px] text-white"><span className="mr-3">•</span>Política de Privacidade</Link>
                        <Link href="#" className="text-[16px] text-white"><span className="mr-3">•</span>Contato</Link>
                    </div>
                </footer>
            </div>
        </main>
    );
}