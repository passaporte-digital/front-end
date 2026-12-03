"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { solicitacoesService, type SolicitacaoListagem } from "./solicitacoesService";
import styles from "./[id]/page.module.css";

const prioridades = ["BAIXA", "MEDIA", "ALTA", "URGENTE"] as const;
const categorias = ["CORRETIVA", "PREVENTIVA", "ELETRICA", "MECANICA", "HIDRAULICA", "PNEUMATICA", "OUTROS"] as const;
const rotulo = (valor: string) => valor.replaceAll("_", " ").toLocaleLowerCase("pt-BR").replace(/(^| )\p{L}/gu, (c) => c.toLocaleUpperCase("pt-BR"));

function classeDaPrioridade(valor: string) {
  const normalizada = valor.trim().toLocaleUpperCase("pt-BR").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  switch (normalizada) {
    case "BAIXA": return styles.prioridadeBaixa;
    case "MEDIA": return styles.prioridadeMedia;
    case "ALTA": return styles.prioridadeAlta;
    case "URGENTE": return styles.prioridadeUrgente;
    default: return styles.prioridadePadrao;
  }
}

function classeDoStatus(valor: string) {
  const normalizado = valor.trim().toLocaleUpperCase("pt-BR").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replaceAll("_", " ");
  if (normalizado === "EM ANALISE") return styles.statusAnalise;
  if (normalizado === "EM MANUTENCAO") return styles.statusManutencao;
  if (["CONCLUIDO", "CONCLUIDA"].includes(normalizado)) return styles.statusConcluido;
  if (["CANCELADO", "CANCELADA"].includes(normalizado)) return styles.statusCancelado;
  return styles.statusAnalise;
}

export default function DetalheSolicitacao({ id }: { id: string }) {
  const router = useRouter();
  const [item, setItem] = useState<SolicitacaoListagem | null>(null);
  const [prioridade, setPrioridade] = useState("");
  const [prioridadesAbertas, setPrioridadesAbertas] = useState(false);
  const [categoria, setCategoria] = useState("");
  const [categoriasAbertas, setCategoriasAbertas] = useState(false);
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

  async function encaminhar() {
    if (!prioridade || !categoria || !responsavel.trim()) {
      setErro("Ainda tem campos vazios");
      return;
    }
    setSalvando(true);
    setErro("");
    try {
      await solicitacoesService.encaminhar(id, prioridade, categoria, responsavel.trim());
      setSucesso(true);
    } catch (falha) {
      setErro(falha instanceof Error ? falha.message : "Não foi possível encaminhar.");
    } finally { setSalvando(false); }
  }

  return <>
      {!item ? <p>{erro || "Carregando solicitação..."}</p> : <>
        <article className={styles.relato}>
          <div className={styles.badges}>
            <span className={`${styles.status} ${classeDoStatus(item.status)}`}>{rotulo(item.status)}</span>
            <span className={`${styles.prioridade} ${classeDaPrioridade(item.prioridade)}`}>{rotulo(item.prioridade)}</span>
          </div>
          <strong>Relato do aluno:</strong><p>{item.descricao}</p>
          <small>Aberto em: {new Date(item.criadoEm).toLocaleString("pt-BR")}</small>
        </article>
        <article className={styles.formCard}>
          <h2>Encaminhar para a manutenção</h2>
          <div className={styles.campos}>
            <div className={styles.campoPrioridade} onBlur={(evento) => {
              if (!evento.currentTarget.contains(evento.relatedTarget as Node | null)) {
                setPrioridadesAbertas(false);
              }
            }}>
              <span>Prioridade:</span>
              <button
                type="button"
                className={styles.seletorPrioridade}
                aria-haspopup="listbox"
                aria-expanded={prioridadesAbertas}
                onClick={() => { setPrioridadesAbertas((aberta) => !aberta); setCategoriasAbertas(false); }}
              >
                {prioridade ? rotulo(prioridade) : "Selecione"}
                <span aria-hidden="true">⌄</span>
              </button>
              {prioridadesAbertas && <>
                <button type="button" className={styles.prioridadeBackdrop} aria-label="Fechar opções" onClick={() => { setPrioridadesAbertas(false); setCategoriasAbertas(false); }} />
                <div className={styles.prioridades} role="listbox" aria-label="Prioridade">
                {prioridades.map((valor) => (
                  <button
                    key={valor}
                    type="button"
                    role="option"
                    aria-selected={prioridade === valor}
                    className={`${styles.opcaoPrioridade} ${classeDaPrioridade(valor)} ${prioridade === valor ? styles.prioridadeSelecionada : ""}`}
                    onClick={() => { setPrioridade(valor); setPrioridadesAbertas(false); }}
                  >
                    {rotulo(valor)}
                  </button>
                ))}
                </div>
              </>}
            </div>
            <div className={styles.campoCategoria} onBlur={(evento) => {
              if (!evento.currentTarget.contains(evento.relatedTarget as Node | null)) setCategoriasAbertas(false);
            }}>
              <span>Categoria Técnica:</span>
              <button type="button" className={styles.seletorCategoria} aria-haspopup="listbox" aria-expanded={categoriasAbertas} onClick={() => { setCategoriasAbertas((aberta) => !aberta); setPrioridadesAbertas(false); }}>
                {categoria ? rotulo(categoria) : "Selecione"}<span aria-hidden="true">⌄</span>
              </button>
              {categoriasAbertas && <>
                <button type="button" className={styles.prioridadeBackdrop} aria-label="Fechar opções" onClick={() => { setCategoriasAbertas(false); setPrioridadesAbertas(false); }} />
                <div className={styles.menuCategorias} role="listbox" aria-label="Categoria técnica">
                  {categorias.map((valor) => (
                    <button key={valor} type="button" role="option" aria-selected={categoria === valor} className={`${styles.opcaoCategoria} ${valor === "OUTROS" ? styles.outrasCategorias : ""} ${categoria === valor ? styles.categoriaSelecionada : ""}`} onClick={() => { setCategoria(valor); setCategoriasAbertas(false); }}>
                      {rotulo(valor)}
                    </button>
                  ))}
                </div>
              </>}
            </div>
            <label>Técnico<input value={responsavel} maxLength={50} onChange={(event) => setResponsavel(event.target.value)} placeholder="Ex.: Ricardo" /></label>
          </div>
          {erro && <p className={styles.erro} role="alert">{erro}</p>}
          <button className={styles.enviar} onClick={() => void encaminhar()} disabled={salvando}>{salvando ? "Encaminhando..." : "Encaminhar para Manutenção"}</button>
        </article>
      </>}
      {sucesso && createPortal(
        <div className={styles.sucessoOverlay}>
          <section className={styles.sucesso} role="dialog" aria-modal="true" aria-labelledby="sucesso-encaminhamento-titulo">
            <span aria-hidden="true">✓</span>
            <strong id="sucesso-encaminhamento-titulo">Solicitação encaminhada com sucesso!</strong>
            <p>A solicitação foi encaminhada e está em aguardo para aprovação do responsável.</p>
            <button type="button" onClick={() => setSucesso(false)}>Voltar</button>
          </section>
        </div>,
        document.body
      )}
  </>;
}
