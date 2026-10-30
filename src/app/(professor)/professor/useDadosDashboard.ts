"use client";

<<<<<<< HEAD
import { startTransition, useEffect, useMemo, useState } from "react";
import { listarSolicitacoes, type Solicitacao } from "@/features/solicitacoes";
import {
  USAR_DADOS_DEMO,
  distribuirPorCategoria,
  distribuirStatusMaquinas,
  maquinasDemo,
  resumirKpis,
  serieMensal,
  solicitacoesDemo,
  type DadosDashboard,
  type ResumoDashboard,
  type StatusEquipamento,
} from "@/features/dashboard";
import { maquinaService } from "./maquinas/maquinaService";

type ResultadoCarga = {
  solicitacoes: Solicitacao[];
  maquinas: StatusEquipamento[];
  problemas: string[];
};

type EstadoDashboard = {
  resumo: ResumoDashboard | null;
  carregando: boolean;
  erro: string | null;
};

function mensagemDeErro(motivo: unknown): string {
  // `fetch` rejeita com TypeError quando a API está fora do ar / bloqueada.
  if (motivo instanceof TypeError) {
    return "Não foi possível conectar à API.";
  }

  return motivo instanceof Error
    ? motivo.message
    : "Falha ao carregar os dados do dashboard.";
}

/**
 * Carrega os dados do dashboard (demo ou API) somente depois do mount.
 *
 * O "agora" (`new Date()`) é lido dentro do `useEffect` de propósito: durante
 * o render/prerender de Client Components o Next.js bloqueia a leitura do
 * relógio. Assim o HTML pré-renderizado é sempre o skeleton, sem divergir na
 * hidratação.
 */
async function carregarDados(referencia: Date): Promise<ResultadoCarga> {
  if (USAR_DADOS_DEMO) {
    return {
      solicitacoes: solicitacoesDemo(referencia),
      maquinas: maquinasDemo(),
      problemas: [],
    };
  }

  const [resultadoSolicitacoes, resultadoMaquinas] = await Promise.allSettled([
    listarSolicitacoes(),
    maquinaService.listarMaquinas(),
  ]);

  const problemas: string[] = [];

  let solicitacoes: Solicitacao[] = [];
  if (resultadoSolicitacoes.status === "fulfilled") {
    solicitacoes = resultadoSolicitacoes.value;
  } else {
    problemas.push(mensagemDeErro(resultadoSolicitacoes.reason));
  }

  let maquinas: StatusEquipamento[] = [];
  if (resultadoMaquinas.status === "fulfilled") {
    maquinas = resultadoMaquinas.value;
  } else {
    problemas.push(mensagemDeErro(resultadoMaquinas.reason));
  }

  return { solicitacoes, maquinas, problemas };
}

export function useDadosDashboard(): EstadoDashboard {
  const [dados, setDados] = useState<DadosDashboard | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    let cancelado = false;
    const referencia = new Date();

    carregarDados(referencia).then(({ solicitacoes, maquinas, problemas }) => {
      if (cancelado) return;

      startTransition(() => {
        setDados({ solicitacoes, maquinas, referencia });
        setErro(
          problemas.length > 0 ? [...new Set(problemas)].join(" ") : null
        );
        setCarregando(false);
      });
    });

    return () => {
      cancelado = true;
    };
  }, []);

  const resumo = useMemo<ResumoDashboard | null>(() => {
    if (!dados) return null;

    return {
      kpis: resumirKpis(dados.solicitacoes),
      serie: serieMensal(dados.solicitacoes, dados.referencia),
      categorias: distribuirPorCategoria(dados.solicitacoes),
      statusEquipamentos: distribuirStatusMaquinas(dados.maquinas),
    };
  }, [dados]);

  return { resumo, carregando, erro };
}
