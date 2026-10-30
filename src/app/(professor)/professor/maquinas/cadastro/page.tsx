"use client";

import { useState } from "react";
import styles from "./cadastro.module.css";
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
    <div className={styles.pagina}>
      {/* Cabeçalho */}
      <div className={styles.cabecalho}>
        <h1 className={styles.titulo}>
          + Nova Máquina
        </h1>
        <p className={styles.subtitulo}>
          Registra aqui a sua nova máquina
        </p>
      </div>

      <form onSubmit={handleSubmit} className={styles.formulario}>
        {/* Máquina */}
        <div>
          <label
            htmlFor="nome"
            className={styles.rotulo}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V9h7v11M3 20h12M7 9V4h5l4 5M14 3l6 6M16 3l5 5M7 13h1" /></svg>
            Máquina
          </label>
          <input
            id="nome"
            type="text"
            placeholder="Digite o nome da máquina..."
            value={form.nome}
            maxLength={100}
            onChange={(e) => atualizarCampo("nome", e.target.value)}
            className={styles.campo}
          />
        </div>

        {/* Descrição */}
        <div>
          <label
            htmlFor="descricao"
            className={styles.rotulo}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h14v15l-4 3H5zM8 7h8M8 11h8M8 15h5" /></svg>
            Descrição
          </label>
          <textarea
            id="descricao"
            placeholder="Descreva a máquina detalhadamente, com todas as informações necessárias..."
            value={form.descricao}
            maxLength={500}
            onChange={(e) => atualizarCampo("descricao", e.target.value)}
            rows={5}
            className={styles.descricao}
          />
        </div>

        {/* Anexar imagem */}
        <div>
          <label className={styles.rotulo}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4H4v16h16V10M4 16l5-5 6 6 3-3 2 2M18 2v6M15 5h6" /><circle cx="9" cy="7" r="1" /></svg>
            Anexar imagem
          </label>
          <div className={styles.upload}>
            <div className={styles.adicionar}>
              <span className={styles.mais}>+</span>
            </div>
            <p className={styles.instrucao}>
              Arraste e solte a imagem aqui ou{" "}
              <button
                type="button"
                onClick={() => document.getElementById("arquivo")?.click()}
                className={styles.selecionar}
              >
                clique para selecionar
              </button>
            </p>
            <p className={styles.ajuda}>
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

        <div className={styles.acoes}>
          <button
            type="submit"
            disabled={salvando || fazendoUpload}
            className={styles.registrar}
          >
            {salvando ? "Salvando..." : "Registrar máquina"}
            <span>+</span>
          </button>
        </div>
      </form>
    </div>
  );
}
