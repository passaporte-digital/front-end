"use client";

import { useState } from "react";
import { maquinaService } from "./maquinaService";
import type { MaquinaRequest } from "./maquina";

type MaquinaForm = {
  nome: string;
  descricao: string;
  urlFoto: string;
};

const TIPOS_IMAGEM_ACEITOS = ["image/jpeg", "image/png"];
const TAMANHO_MAXIMO_BYTES = 10 * 1024 * 1024;

export default function TelaCadastroMaquina() {
  const [form, setForm] = useState<MaquinaForm>({
    nome: "",
    descricao: "",
    urlFoto: "",
  });

  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [sucesso, setSucesso] = useState<string | null>(null);
  const [fazendoUpload, setFazendoUpload] = useState(false);

  function atualizarCampo<T extends keyof MaquinaForm>(campo: T, valor: MaquinaForm[T]) {
    setForm((prev) => ({ ...prev, [campo]: valor }));
  }

  async function handleArquivoSelecionado(arquivo: File | null) {
    if (!arquivo) {
      return;
    }

    if (!TIPOS_IMAGEM_ACEITOS.includes(arquivo.type)) {
      setErro("Formato inválido. Envie uma imagem JPG ou PNG.");
      return;
    }

    if (arquivo.size > TAMANHO_MAXIMO_BYTES) {
      setErro("Imagem muito grande. O tamanho máximo é 10MB.");
      return;
    }

    setFazendoUpload(true);
    setErro(null);

    try {
      const url = await maquinaService.uploadImagem(arquivo);
      atualizarCampo("urlFoto", url);
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Erro ao fazer upload da imagem");
    } finally {
      setFazendoUpload(false);
    }
  }

  async function handleSubmit(evento: React.FormEvent) {
    evento.preventDefault();
    setErro(null);
    setSucesso(null);
    setSalvando(true);

    try {
      const request: MaquinaRequest = {
        nome: form.nome,
        descricao: form.descricao || undefined,
        urlFoto: form.urlFoto || undefined,
      };

      const resposta = await maquinaService.cadastrarMaquina(request);

      setSucesso(`Máquina "${resposta.nome}" (${resposta.codigo}) cadastrada com sucesso.`);
      setForm({ nome: "", descricao: "", urlFoto: "" });
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Erro inesperado ao cadastrar máquina");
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
          {/* Máquina */}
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
              maxLength={100}
              onChange={(e) => atualizarCampo("nome", e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
            />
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
              maxLength={500}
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
              {fazendoUpload && (
                <p className="mt-2 text-xs font-semibold text-blue-600" role="status">
                  Enviando imagem...
                </p>
              )}
              {!fazendoUpload && form.urlFoto && (
                <p className="mt-2 text-xs font-semibold text-green-600" role="status">
                  Imagem anexada com sucesso.
                </p>
              )}
              <input
                id="arquivo"
                type="file"
                accept="image/jpeg,image/png"
                className="hidden"
                onChange={(e) => {
                  const arquivo = e.target.files?.[0];
                  if (arquivo) {
                    void handleArquivoSelecionado(arquivo);
                  }
                }}
              />
            </div>
          </div>

          {sucesso && (
            <p className="text-sm text-green-600" role="status">
              {sucesso}
            </p>
          )}

          {erro && (
            <p className="text-sm text-red-600" role="alert">
              {erro}
            </p>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={salvando || fazendoUpload}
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
