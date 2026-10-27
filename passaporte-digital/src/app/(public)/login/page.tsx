import Image from "next/image";
import Link from "next/link";
import { LoginForm } from "@/features/auth";

export default function LoginPage() {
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

                    {/* Formulário desacoplado da Feature Auth */}
                    <LoginForm />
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
