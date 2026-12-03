
"use client";

import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";

export default function QrCodePage() {
    const [loginUrl, setLoginUrl] = useState("");

    useEffect(() => {
        // Usa o mesmo domínio em que esta página está aberta.
        const url = new URL("/login", window.location.origin);
        setLoginUrl(url.toString());
    }, []);

    return (
        <main className="min-h-screen flex flex-col items-center justify-center gap-6 bg-white p-8 text-center">
            <h1 className="text-3xl font-bold text-[#00579D]">
                Passaporte Digital das Máquinas
            </h1>

            <p className="max-w-md text-gray-700">
                Escaneie o QR Code para acessar a página
                de login do sistema.
            </p>

            <div className="rounded-2xl border border-gray-200 p-6">
                {loginUrl ? (
                    <QRCodeSVG
                        value={loginUrl}
                        size={280}
                        level="H"
                        includeMargin
                    />
                ) : (
                    <p>Gerando QR Code...</p>
                )}
            </div>

            {loginUrl && (
                <p className="break-all text-sm text-gray-600">
                    {loginUrl}
                </p>
            )}

            <button
                type="button"
                onClick={() => window.print()}
                className="rounded-xl bg-[#00579D] px-6 py-3 font-semibold text-white hover:bg-[#004477] print:hidden"
            >
                Imprimir QR Code
            </button>
        </main>
    );
}
