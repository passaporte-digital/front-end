"use client";

import { useState } from "react";

type MaquinaForm = {
  nome: string;
  status: string;
  descricao: string;
  urlFoto: string;
};

export default function TelaCadastroMaquina() {
  const [form, setForm] = useState<MaquinaForm>({
    nome: "",
    status: "",
    descricao: "",
    urlFoto: "",
  });

  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  function atualizarCampo<T extends keyof MaquinaForm>(campo: T, valor: MaquinaForm[T]) {
    setForm((prev) => ({ ...prev, [campo]: valor }));
  }

  async function handleSubmit(evento: React.FormEvent) {
    evento.preventDefault();
    setErro(null);
    setSalvando(true);

    try {
      // TODO: chamar a API de cadastro de máquinas.
      // const resposta = await fetch("URL_DA_API/maquinas", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({
      //     nome: form.nome,
      //     status: form.status,
      //     descricao: form.descricao,
      //     urlFoto: form.urlFoto,
      //   }),
      // });
      // if (!resposta.ok) throw new Error("Erro ao registrar máquina");
      // await resposta.json();
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Erro inesperado");
    } finally {
      setSalvando(false);
    }
  }

  return (
    <section className="p-4 md:p-8">
      <div className="mx-auto w-full max-w-5xl rounded-2xl bg-white p-6 shadow-2xl md:p-8">
        {/* Cabeçalho */}
        <div className="mb-6">
          <h1 className="text-xl font-bold text-blue-600 md:text-2xl">
            + Nova Máquina
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Registra aqui a sua nova máquina
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Linha: Máquina + Status */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label
                htmlFor="nome"
                className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700"
              >
                <span className="text-blue-600">+#</span>
                Máquina
              </label>
              <input
                id="nome"
                type="text"
                placeholder="Digite o nome da máquina..."
                value={form.nome}
                onChange={(e) => atualizarCampo("nome", e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="status"
                className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700"
              >
                <span className="text-blue-600">#</span>
                Status
              </label>
              <input
                id="status"
                type="text"
                placeholder="Selecione o status..."
                value={form.status}
                onChange={(e) => atualizarCampo("status", e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          {/* Descrição */}
          <div>
            <label
              htmlFor="descricao"
              className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700"
            >
              <span className="text-blue-600">#</span>
              Descrição
            </label>
            <textarea
              id="descricao"
              placeholder="Descreva a máquina detalhadamente, com todas as informações necessárias..."
              value={form.descricao}
              onChange={(e) => atualizarCampo("descricao", e.target.value)}
              rows={5}
              className="w-full resize-y rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Anexar imagem */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
              <span className="text-blue-600">#</span>
              Anexar imagem
            </label>
            <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 px-4 py-8 text-center transition hover:border-blue-400 hover:bg-blue-50/40">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full border-2 border-blue-600 text-blue-600">
                <span className="text-xl leading-none">+</span>
              </div>
              <p className="text-sm text-gray-600">
                Arraste e solte a imagem aqui ou{" "}
                <button
                  type="button"
                  onClick={() => document.getElementById("arquivo")?.click()}
                  className="font-semibold text-blue-600 underline underline-offset-2 hover:text-blue-700"
                >
                  clique para selecionar
                </button>
              </p>
              <p className="mt-1 text-xs text-gray-400">
                Aceitamos JPG e PNG (Máx. 10MB por arquivo, opcional)
              </p>
              <input
                id="arquivo"
                type="file"
                accept="image/jpeg,image/png"
                className="hidden"
                onChange={(e) => {
                  const arquivo = e.target.files?.[0];
                  if (arquivo) {
                    // TODO: fazer upload e preencher urlFoto
                    // const url = await uploadImagem(arquivo);
                    // atualizarCampo("urlFoto", url);
                  }
                }}
              />
            </div>
          </div>

          {erro && (
            <p className="text-sm text-red-600" role="alert">
              {erro}
            </p>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={salvando}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-400"
            >
              {salvando ? "Salvando..." : "Registrar máquina"}
              <span>+</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}