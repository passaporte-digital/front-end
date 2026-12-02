"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Cog, FileText, ShieldAlert, ArrowUpNarrowWide, ImagePlus, CirclePlus, Plus } from "lucide-react";
import { authService } from "@/features/auth";
import { registrarSolicitacao } from "@/features/solicitacoes";
import { mensagemErroHttp } from "@/features/api/mensagemErroHttp";
import styles from "./page.module.css";

type Maquina = { id: number; nome: string; codigo?: string };

const API_BASE = "/api/backend";
const CATEGORIAS = ["CORRETIVA", "PREVENTIVA", "MECANICA", "ELETRICA", "HIDRAULICA", "PNEUMATICA", "OUTROS"];
const PRIORIDADES = ["BAIXA", "MEDIA", "ALTA"];
const MAX_ARQUIVO_BYTES = 10 * 1024 * 1024;
const TIPOS_ARQUIVO = ["image/jpeg", "image/png", "application/pdf"];

export default function RegistrarSolicitacaoPage() {
  const inputArquivo = useRef<HTMLInputElement>(null);
  const [maquinas, setMaquinas] = useState<Maquina[]>([]);
  const [maquinaId, setMaquinaId] = useState("");
  const [tipo, setTipo] = useState("");
  const [prioridade, setPrioridade] = useState("");
  const [descricao, setDescricao] = useState("");
  const [arquivos, setArquivos] = useState<File[]>([]);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");
  const [carregandoMaquinas, setCarregandoMaquinas] = useState(true);
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    const token = authService.getToken();
    fetch(`${API_BASE}/maquinas`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      cache: "no-store",
    })
      .then(async (resposta) => {
        if (!resposta.ok) throw new Error(await mensagemErroHttp(resposta, "Não foi possível carregar as máquinas. Tente novamente."));
        const dados: unknown = await resposta.json();
        if (!Array.isArray(dados)) throw new Error("A API retornou uma lista inválida de máquinas.");
        setMaquinas(dados as Maquina[]);
      })
      .catch((falha: unknown) => {
        setErro(falha instanceof Error ? falha.message : "Erro ao carregar máquinas.");
      })
      .finally(() => setCarregandoMaquinas(false));
  }, []);

  function selecionarArquivos(selecao: FileList | null) {
    if (!selecao) return;
    const selecionados = Array.from(selecao);
    const invalido = selecionados.find(
      (arquivo) => !TIPOS_ARQUIVO.includes(arquivo.type) || arquivo.size > MAX_ARQUIVO_BYTES,
    );
    if (invalido) {
      setErro("Selecione arquivos JPG, PNG ou PDF de até 10 MB cada.");
      return;
    }
    setErro("");
    setArquivos((atuais) => [...atuais, ...selecionados]);
  }

  async function enviar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErro("");
    setSucesso("");
    if (arquivos.length > 0) {
      setErro("O envio de evidências ainda não está disponível na API. Remova os arquivos para registrar a solicitação.");
      return;
    }
    setEnviando(true);
    try {
      const solicitacao = await registrarSolicitacao({
        maquinaId: Number(maquinaId),
        tipo,
        descricao: descricao.trim(),
        prioridade,
      });
      setSucesso(`Solicitação ${solicitacao.numero} registrada com sucesso.`);
      setMaquinaId("");
      setTipo("");
      setPrioridade("");
      setDescricao("");
    } catch (falha: unknown) {
      setErro(falha instanceof Error ? falha.message : "Não foi possível registrar a solicitação.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <section className={styles.page}>
      <header className={styles.titleCard}>
        <h1>
          <Plus aria-hidden="true" strokeWidth={2.5} /> Registrar solicitação
        </h1>
        <p>Registre aqui a sua solicitação de manutenção</p>
      </header>

      <form className={styles.form} onSubmit={enviar}>
        <div className={styles.fields}>
          <label className={styles.field}>
            <span className={styles.label}>
              <Cog aria-hidden="true" /> Máquina
            </span>
            <select required value={maquinaId} onChange={(event) => setMaquinaId(event.target.value)}>
              <option value="">{carregandoMaquinas ? "Carregando máquinas..." : "Selecione a máquina..."}</option>
              {maquinas.map((maquina) => (
                <option key={maquina.id} value={maquina.id}>
                  {maquina.codigo ? `${maquina.codigo} — ` : ""}
                  {maquina.nome}
                </option>
              ))}
            </select>
          </label>

          <label className={styles.field}>
            <span className={styles.label}>
              <ShieldAlert aria-hidden="true" /> Categoria Técnica
            </span>
            <select required value={tipo} onChange={(event) => setTipo(event.target.value)}>
              <option value="">Selecione o tipo do problema...</option>
              {CATEGORIAS.map((categoria) => (
                <option key={categoria} value={categoria}>
                  {categoria}
                </option>
              ))}
            </select>
          </label>

          <label className={`${styles.field} ${styles.descriptionField}`}>
            <span className={styles.label}>
              <FileText aria-hidden="true" /> Descrição
            </span>
            <textarea
              required
              maxLength={200}
              value={descricao}
              onChange={(event) => setDescricao(event.target.value)}
              placeholder="Descreva detalhadamente o que ocorreu..."
            />
            <small className={styles.counter}>{descricao.length}/200</small>
          </label>

          <label className={styles.field}>
            <span className={styles.label}>
              <ArrowUpNarrowWide aria-hidden="true" /> Prioridade
            </span>
            <select required value={prioridade} onChange={(event) => setPrioridade(event.target.value)}>
              <option value="">Escolha o nível de prioridade da sua solicitação...</option>
              {PRIORIDADES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className={styles.evidence}>
          <span className={styles.label}>
            <ImagePlus aria-hidden="true" /> Anexar evidências
          </span>
          <button
            className={styles.dropzone}
            type="button"
            onClick={() => inputArquivo.current?.click()}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault();
              selecionarArquivos(event.dataTransfer.files);
            }}
          >
            <CirclePlus className={styles.plus} aria-hidden="true" strokeWidth={1.75} />
            <span>Arraste e solte arquivos aqui ou clique para selecionar.</span>
            <small>Aceitamos JPG, PNG e PDF (Máx. 10MB por arquivo, opcional).</small>
          </button>
          <input
            ref={inputArquivo}
            className={styles.fileInput}
            type="file"
            accept="image/jpeg,image/png,application/pdf"
            multiple
            onChange={(event) => selecionarArquivos(event.target.files)}
          />
          {arquivos.length > 0 && (
            <p className={styles.success}>
              Evidência(s) anexada(s) com sucesso!
            </p>
          )}
          {arquivos.length > 0 && (
            <ul className={styles.fileList}>
              {arquivos.map((arquivo, indice) => (
                <li key={`${arquivo.name}-${indice}`}>
                  {arquivo.name}
                  <button
                    type="button"
                    aria-label={`Remover ${arquivo.name}`}
                    onClick={() => setArquivos((atuais) => atuais.filter((_, i) => i !== indice))}
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {erro && (
          <p className={styles.error} role="alert">
            {erro}
          </p>
        )}
        {sucesso && (
          <p className={styles.success} role="status">
            {sucesso}
          </p>
        )}
        <div className={styles.actions}>
          <button
            className={styles.submit}
            type="submit"
            disabled={enviando || carregandoMaquinas || maquinas.length === 0}
          >
            {enviando ? (
              "Registrando..."
            ) : (
              <>
                Registrar solicitação <Plus aria-hidden="true" strokeWidth={2.25} />
              </>
            )}
          </button>
        </div>
      </form>
    </section>
  );
}
