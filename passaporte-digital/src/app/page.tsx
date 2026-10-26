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
                <section className="flex">
                  <div className="mt-50">
                    <img 
                        src="/images/gradient_eclipse_1130x424.png"
                        alt="Eclipse Gradiente de Fundo"
                        className="absolute left-0 top-[45%] -translate-y-1/2"
                    />
                    <div className="relative pl-15">
                        <p className="text-[96px] font-bold text-[#00579D] drop-shadow-[0px_4px_4px_rgba(0,0,0,0.25)] text-left w-[1000px]">Passaporte Digital de Máquinas</p>
                    </div>
                    <div className="relative ml-15 w-[140px] h-[5px] bg-[#00579D] rounded-full drop-shadow-[0px_5px_5px_rgba(0,0,0,0.5)]"/>
                  </div>
                  <div className="relative ml-auto mt-15 pr-35">
                    <div className="flex flex-col items-center rounded-3xl bg-[#E3EDFF]/66 w-[583.86px] h-[730px]">
                      <img
                        src="/images/user_icon_login_96x100.png"
                        alt="Ícone de Usuário"
                        className="shrink-0 pt-15"
                      />
                      <p className="text-[30px] font-bold text-[#000000] pt-3">Bem vindo(a)!</p>
                      <p className="text-[20px] text-[#626466]">Faça login para continuar</p>

                      <p className="text-[20px] text-[#000000] pt-3 pl-15 self-start">E-mail</p>
                      <img
                        src="/images/email_icon_24x24.png"
                        alt="Ícone de Email"
                        className="absolute left-19 top-78.5 shrink-0"
                      />
                      <input
                        type="email"
                        placeholder="Digite seu e-mail"
                        className="w-[468px] h-[56px] mt-2 bg-[#FFFFFF] text-[18px] text-[#626466] pl-15 rounded-xl border border-[#00579D] border-[1px]"
                      />

                      <p className="text-[20px] text-[#000000] pt-10 pl-15 self-start">Senha</p>
                      <img
                        src="/images/lock_password_icon_24x24.png"
                        alt="Ícone de Email"
                        className="absolute left-19 top-111.5 shrink-0"
                      />
                      <a href="#" className="absolute top-112.5 left-120">
                        <img
                          src="/images/eye_icon_27x19.png"
                          alt="Ícone de visualização de senha"
                          className="shrink-0"
                        />
                      </a>
                      <input
                        type="password"
                        placeholder="Digite sua senha"
                        className="w-[468px] h-[56px] mt-2 bg-[#FFFFFF] text-[18px] text-[#626466] pl-15 rounded-xl border border-[#00579D] border-[1px]"
                      />

                      <div className="flex w-full justify-center items-center pt-2 gap-13">
                        <label className="flex items-center">
                          <input
                            type="checkbox"
                            className="appearance-none w-[24px] h-[24px] bg-white border border-[#00579D] rounded-md checkbox-personalizado shrink-0 cursor-pointer"
                          />
                          <span className="text-[18px] text-[#626466] pl-2">
                            Lembrar meu acesso
                          </span>
                        </label>

                        <a href="#" className="text-[18px] text-[#00579D]">
                          Esqueci minha senha
                        </a>
                      </div>

                      <button className="w-[466px] h-[65px] bg-[#00579D] font-bold text-[25px] rounded-xl mt-20 drop-shadow-[2px_2px_2px_rgba(0,0,0,0.5)] cursor-pointer hover:bg-[#FFFFFF] hover:text-[#00579D]">
                        Entrar
                      </button>
                    </div>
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