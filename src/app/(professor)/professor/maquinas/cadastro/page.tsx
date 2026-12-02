"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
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
  const [arquivoInvalido, setArquivoInvalido] = useState(false);
  const [fazendoUpload, setFazendoUpload] = useState(false);

  function atualizarCampo<T extends keyof MaquinaForm>(campo: T, valor: MaquinaForm[T]) {
    setForm((prev) => ({ ...prev, [campo]: valor }));
  }

  async function handleArquivoSelecionado(arquivo: File | null) {
    if (!arquivo) {
      return;
    }

    if (!TIPOS_IMAGEM_ACEITOS.includes(arquivo.type)) {
      setErro(null);
      setArquivoInvalido(true);
      return;
    }

    if (arquivo.size > TAMANHO_MAXIMO_BYTES) {
      setErro(null);
      setArquivoInvalido(true);
      return;
    }

    setFazendoUpload(true);
    setErro(null);

    try {
      const url = await maquinaService.uploadImagem(arquivo);
      atualizarCampo("urlFoto", url);
    } catch (e) {
      setErro(e instanceof TypeError
        ? "Não foi possível conectar ao serviço. Tente novamente."
        : e instanceof Error ? e.message : "Não foi possível enviar a imagem.");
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
      setErro(e instanceof TypeError
        ? "Não foi possível conectar ao serviço. Tente novamente."
        : e instanceof Error ? e.message : "Não foi possível cadastrar a máquina.");
    } finally {
      setSalvando(false);
    }
  }

  return (
    <div className={`${styles.pagina} maquinas-cadastro-page`}>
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
            <img
              src="/images/machine-arm.svg"
              alt=""
              aria-hidden="true"
              className={styles.icone}
            />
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
            <img
              src="/images/document.svg"
              alt=""
              aria-hidden="true"
              className={styles.icone}
            />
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
            <img
              src="/images/add-image.svg"
              alt=""
              aria-hidden="true"
              className={styles.icone}
            />
            Anexar imagem
          </label>
          <div
            className={styles.upload}
            onClick={() => document.getElementById("arquivo")?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                document.getElementById("arquivo")?.click();
              }
            }}
          >
            <img
              src="/images/add-circle.svg"
              alt=""
              aria-hidden="true"
              className={styles.icone}
            />
          
            <p className={styles.instrucao}>
              Arraste e solte a imagem aqui ou{" "}
              <strong>clique para selecionar</strong>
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
              onClick={(e) => e.stopPropagation()}
              onChange={(e) => {
                const arquivo = e.target.files?.[0];
                if (arquivo) {
                  void handleArquivoSelecionado(arquivo);
                }
                e.target.value = "";
              }}
            />
          </div>
        </div>

        <div className={styles.acoes}>
          {erro && <p className={styles.erroCadastro} role="alert">{erro}</p>}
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

      {sucesso && createPortal(
        <div className={styles.sucessoOverlay}>
          <section
            className={styles.sucessoCard}
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-sucesso-maquina"
            aria-describedby="descricao-sucesso-maquina"
          >
            <div className={styles.iconeSucesso} aria-hidden="true">
              <svg viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="24" r="20" />
                <path d="m13 24 7 7 15-16" />
              </svg>
            </div>
            <h2 id="titulo-sucesso-maquina">Máquina registrada com sucesso!</h2>
            <p id="descricao-sucesso-maquina">
              A máquina foi registrada no sistema com sucesso, com todos os detalhes prontos.
            </p>
            <button
              type="button"
              className={styles.voltarSucesso}
              onClick={() => setSucesso(null)}
            >
              Voltar
            </button>
          </section>
        </div>,
        document.body
      )}
      {arquivoInvalido && createPortal(
        <div className={styles.sucessoOverlay}>
          <section
            className={styles.arquivoInvalidoCard}
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="titulo-arquivo-invalido"
            aria-describedby="descricao-arquivo-invalido"
          >
            <div className={styles.iconeErroArquivo} aria-hidden="true">
              <svg viewBox="0 0 48 48" fill="none">
                <path d="M20.5 6.8a4 4 0 0 1 7 0l17 29.5a4 4 0 0 1-3.5 6H7a4 4 0 0 1-3.5-6l17-29.5Z" />
                <path d="M24 17v12" />
                <circle cx="24" cy="35" r="1" />
              </svg>
            </div>
            <h2 id="titulo-arquivo-invalido">Arquivo inválido!</h2>
            <p id="descricao-arquivo-invalido">
              Verifique se o arquivo está no padrão aceito: JPG ou PNG de até 10 MB.
            </p>
            <button
              type="button"
              className={styles.voltarSucesso}
              onClick={() => setArquivoInvalido(false)}
            >
              Voltar
            </button>
          </section>
        </div>,
        document.body
      )}
    </div>
  );
}
