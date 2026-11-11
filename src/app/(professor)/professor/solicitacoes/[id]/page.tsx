"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { solicitacoesService, type SolicitacaoListagem } from "../solicitacoesService";
import styles from "./page.module.css";

const prioridades = ["BAIXA", "MEDIA", "ALTA", "URGENTE"] as const;
const categorias = ["CORRETIVA", "PREVENTIVA", "ELETRICA", "MECANICA", "HIDRAULICA", "PNEUMATICA", "OUTROS"] as const;
const rotulo = (valor: string) => valor.replaceAll("_", " ").toLocaleLowerCase("pt-BR").replace(/(^| )\p{L}/gu, (c) => c.toLocaleUpperCase("pt-BR"));

export default function EncaminharSolicitacaoPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [item, setItem] = useState<SolicitacaoListagem | null>(null);
  const [prioridade, setPrioridade] = useState("");
  const [categoria, setCategoria] = useState("");
  const [responsavel, setResponsavel] = useState("");
  const [erro, setErro] = useState("");
  const [salvando, setSalvando] = useState(false);
  const [sucesso, setSucesso] = useState(false);

  useEffect(() => {
    let ativo = true;
    solicitacoesService.listarSolicitacoes().then((lista) => {
      if (ativo) setItem(lista.find((solicitacao) => String(solicitacao.id) === id) ?? null);
    }).catch(() => { if (ativo) setErro("Não foi possível carregar a solicitação."); });
    return () => { ativo = false; };
  }, [id]);

  useEffect(() => {
    if (!sucesso) return;
    const timer = window.setTimeout(() => setSucesso(false), 2000);
    return () => window.clearTimeout(timer);
  }, [sucesso]);

  async function encaminhar() {
    if (!prioridade || !categoria || !responsavel.trim()) {
      setErro("Ainda tem campos vazios");
      return;
    }
    setSalvando(true);
    setErro("");
    try {
      await solicitacoesService.encaminhar(id, prioridade, categoria, responsavel.trim());
      setErro("");
      setSucesso(true);
    } catch (falha) {
      setErro(falha instanceof Error ? falha.message : "Não foi possível encaminhar.");
    } finally { setSalvando(false); }
  }

  return <div className={styles.overlay} onMouseDown={() => router.back()} role="presentation">
    <section className={styles.modal} role="dialog" aria-modal="true" aria-label="Encaminhar solicitação" onMouseDown={(event) => event.stopPropagation()}>
      <button className={styles.fechar} onClick={() => router.back()} aria-label="Fechar" type="button">×</button>
      {!item ? <p>{erro || "Carregando solicitação..."}</p> : <>
        <article className={styles.relato}>
          <div className={styles.badges}><span className={styles.status}>{rotulo(item.status)}</span><span className={styles.prioridade}>{rotulo(item.prioridade)}</span></div>
          <strong>Relato do aluno:</strong><p>{item.descricao}</p>
          <small>Aberto em: {new Date(item.criadoEm).toLocaleString("pt-BR")}</small>
        </article>
        <article className={styles.formCard}>
          <h2>Encaminhar para a manutenção</h2>
          <div className={styles.campos}>
            <label>Prioridade<select value={prioridade} onChange={(event) => setPrioridade(event.target.value)}><option value="">Selecione</option>{prioridades.map((v) => <option key={v} value={v}>{rotulo(v)}</option>)}</select></label>
            <label>Categoria Técnica<select value={categoria} onChange={(event) => setCategoria(event.target.value)}><option value="">Selecione</option>{categorias.map((v) => <option key={v} value={v}>{rotulo(v)}</option>)}</select></label>
            <label>Técnico<input value={responsavel} maxLength={50} onChange={(event) => setResponsavel(event.target.value)} placeholder="Ex.: Ricardo" /></label>
          </div>
          {erro && <p className={styles.erro} role="alert">{erro}</p>}
          <button className={styles.enviar} onClick={() => void encaminhar()} disabled={salvando}>{salvando ? "Encaminhando..." : "Encaminhar para Manutenção"}</button>
        </article>
      </>}
      {sucesso && <div className={styles.sucessoOverlay}><div className={styles.sucesso}><span>✓</span><strong>Solicitação encaminhada com sucesso!</strong><p>A solicitação foi encaminhada e está em aguardo para aprovação do responsável.</p></div></div>}
    </section>
  </div>;
}
