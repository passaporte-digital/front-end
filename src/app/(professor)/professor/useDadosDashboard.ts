"use client";

import { useEffect, useMemo, useState } from "react";
import { authService } from "@/features/auth";
import type { Solicitacao } from "@/features/solicitacoes";
import {

  distribuirStatusMaquinas,
  resumirKpis,
  serieMensal,
  type ResumoDashboard,
  type StatusEquipamento,
} from "@/features/dashboard";

type Atendimento = { categoriaTecnica: string | null };
type Dados = {
  solicitacoes: Solicitacao[] | null;
  maquinas: StatusEquipamento[] | null;
  atendimentos: Atendimento[] | null;
  referencia: Date;
};

// O proxy configurado no Next encaminha as consultas para localhost:8080.
async function consultar<T>(recurso: string, validar: (item: unknown) => boolean): Promise<T[]> {
  const token = authService.getToken();
  const resposta = await fetch(`/api/backend/${recurso}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
  });
  if (!resposta.ok) throw new Error(`Não foi possível carregar ${recurso}.`);
  const dados: unknown = await resposta.json();
  if (!Array.isArray(dados) || !dados.every(validar)) {
    throw new Error(`Dados de ${recurso} inválidos.`);
  }
  return dados as T[];
}

function objeto(item: unknown): item is Record<string, unknown> {
  return typeof item === "object" && item !== null;
}

export function useDadosDashboard() {
  const [dados, setDados] = useState<Dados | null>(null);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    let cancelado = false;
    const referencia = new Date();

    async function carregar() {
      const resultados = await Promise.allSettled([
        consultar<Solicitacao>("solicitacoes", (item) => objeto(item)
          && typeof item.criadoEm === "string"
          && !Number.isNaN(Date.parse(item.criadoEm))
          && ["EM_ANALISE", "EM_MANUTENCAO", "CONCLUIDO", "CANCELADO"].includes(String(item.status))),
        consultar<StatusEquipamento>("maquinas", (item) => objeto(item)
          && ["OPERANDO", "ATIVA", "EM_MANUTENCAO", "PARADA"].includes(String(item.status))),
        consultar<Atendimento>("atendimentos", (item) => objeto(item)
          && (item.categoriaTecnica === null || typeof item.categoriaTecnica === "string")),
      ]);
      if (cancelado) return;
      const [solicitacoes, maquinas, atendimentos] = resultados;
      const recursos = ["as solicitações", "os equipamentos", "os atendimentos"];
      const falhas = resultados.flatMap((resultado, indice) =>
        resultado.status === "rejected" ? [recursos[indice]] : []);
      setDados({
        solicitacoes: solicitacoes.status === "fulfilled" ? solicitacoes.value : null,
        maquinas: maquinas.status === "fulfilled" ? maquinas.value : null,
        atendimentos: atendimentos.status === "fulfilled" ? atendimentos.value : null,
        referencia,
      });
      setErro(falhas.length ? `Não foi possível carregar ${falhas.join(", ")}. Tente novamente mais tarde.` : null);
    }
    void carregar();
    return () => { cancelado = true; };
  }, []);

  const resumo = useMemo<ResumoDashboard | null>(() => {
    if (!dados) return null;
    return {
      kpis: resumirKpis(dados.solicitacoes ?? []),
      serie: serieMensal(dados.solicitacoes ?? [], dados.referencia),
      // A categoria técnica pertence ao atendimento, não ao tipo da solicitação.
      categorias: Array.from(
        (dados.atendimentos ?? []).reduce((contagem, atendimento) => {
          const categoria = atendimento.categoriaTecnica?.trim() || "Não classificada";
          contagem.set(categoria, (contagem.get(categoria) ?? 0) + 1);
          return contagem;
        }, new Map<string, number>()),
        ([categoria, total]) => ({ categoria, total })
      ).sort((a, b) => b.total - a.total || a.categoria.localeCompare(b.categoria, "pt-BR")),
      statusEquipamentos: distribuirStatusMaquinas(dados.maquinas ?? []),
    };
  }, [dados]);

  return {
    resumo,
    carregando: dados === null,
    erro,
    solicitacoesDisponiveis: dados?.solicitacoes !== null && dados?.solicitacoes !== undefined,
    maquinasDisponiveis: dados?.maquinas !== null && dados?.maquinas !== undefined,
    atendimentosDisponiveis: dados?.atendimentos !== null && dados?.atendimentos !== undefined,
    semSolicitacoes: dados?.solicitacoes?.length === 0,
    semAtendimentos: dados?.atendimentos?.length === 0,
  };
}
