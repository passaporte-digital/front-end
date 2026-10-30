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
=======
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
>>>>>>> 3bf653f01a4099d3e4e29df7e680ed35cb348378
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    let cancelado = false;
    const referencia = new Date();

<<<<<<< HEAD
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
=======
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
>>>>>>> 3bf653f01a4099d3e4e29df7e680ed35cb348378
  }, []);

  const resumo = useMemo<ResumoDashboard | null>(() => {
    if (!dados) return null;
<<<<<<< HEAD

    return {
      kpis: resumirKpis(dados.solicitacoes),
      serie: serieMensal(dados.solicitacoes, dados.referencia),
      categorias: distribuirPorCategoria(dados.solicitacoes),
      statusEquipamentos: distribuirStatusMaquinas(dados.maquinas),
    };
  }, [dados]);

  return { resumo, carregando, erro };
=======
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
>>>>>>> 3bf653f01a4099d3e4e29df7e680ed35cb348378
}
