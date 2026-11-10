"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { maquinaService } from "./maquinaService";
import type { Maquina } from "./maquina";
import { FaixaTitulo } from "./FaixaTitulo";
import DetalhesMaquinaPage from "./[id]/page";
import styles from "./maquinas.module.css";

const IMAGEM_FALLBACK = "/images/maquinas/sem-imagem.svg";

/** Carrega somente as máquinas cadastradas na API. */
async function carregarMaquinas(): Promise<Maquina[]> {
  return maquinaService.listarMaquinas();
}

type StatusCard = {
  rotulo: string;
  classe: string;
};

/** Traduz o status do domínio (ATIVA, EM_MANUTENCAO, PARADA) para o card. */
function obterStatus(status?: string | null): StatusCard {
  const valor = (status ?? "").toLowerCase();

  if (valor.includes("manuten") || valor.includes("reparo")) {
    return { rotulo: "Em manutenção", classe: styles.seloManutencao };
  }

  if (valor.includes("parad") || valor.includes("indispon")) {
    return { rotulo: "Parada", classe: styles.seloParada };
  }

  return { rotulo: "Operacional", classe: styles.seloOperacional };
}

function CardMaquina({ maquina, aoAbrir }: { maquina: Maquina; aoAbrir: (id: number | string) => void }) {
  const [imgSrc, setImgSrc] = useState(
    maquina.urlFoto || maquina.url_foto || IMAGEM_FALLBACK
  );

  const status = obterStatus(maquina.status);
  const ultimaManutencao =
    maquina.ultimaManutencaoData ||
    maquina.ultimaManutencao ||
    "Sem registro";

  return (
    <article className={styles.card}>
      <div className={styles.corpo}>
        <div className={styles.foto}>
          <Image
            src={imgSrc}
            alt={maquina.nome}
            fill
            unoptimized
            sizes="(max-width: 760px) 120px, 160px"
            onError={() => setImgSrc(IMAGEM_FALLBACK)}
          />
        </div>

        <div className={styles.info}>
          <h2 className={styles.nome} title={maquina.nome}>
            {maquina.nome}
          </h2>

          <span className={`${styles.selo} ${status.classe}`}>
            {status.rotulo}
          </span>

          <p className={styles.descricao}>
            {maquina.descricao || "Sem descrição informada."}
          </p>
        </div>
      </div>

      <div className={styles.divisor} aria-hidden="true" />

      <div className={styles.rodape}>
        <div className={styles.manutencao}>
          <span>Última manutenção</span>
          <span>{ultimaManutencao}</span>
        </div>

        <button
          type="button"
          onClick={() => aoAbrir(maquina.id)}
          className={styles.botao}
        >
          Ver Detalhes
        </button>
      </div>
    </article>
  );
}

export default function MaquinasPage() {
  const [maquinas, setMaquinas] = useState<Maquina[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [maquinaSelecionada, setMaquinaSelecionada] = useState<string | null>(null);

  async function buscarMaquinas(sinal?: { cancelado: boolean }) {
    setCarregando(true);
    setErro(null);

    const maxTentativas = 3;

    for (let tentativa = 1; tentativa <= maxTentativas; tentativa += 1) {
      try {
        const dados = await carregarMaquinas();
        if (sinal?.cancelado) return;
        setMaquinas(dados);
        setErro(null);
        setCarregando(false);
        return;
      } catch (e) {
        const mensagem =
          e instanceof Error
            ? e.message
            : "Erro ao conectar à API (http://localhost:8080/maquinas)";
        const podeRepetir =
          tentativa < maxTentativas &&
          (mensagem.includes("401") || mensagem.includes("Sessão"));

        if (podeRepetir) {
          await new Promise((resolver) => {
            window.setTimeout(resolver, 120 * tentativa);
          });
          continue;
        }

        if (sinal?.cancelado) return;
        setErro(mensagem);
        setMaquinas([]);
        setCarregando(false);
        return;
      }
    }
  }

  useEffect(() => {
    const sinal = { cancelado: false };

    async function carregar() {
      await buscarMaquinas(sinal);
    }

    void carregar();
    return () => {
      sinal.cancelado = true;
    };
  }, []);

  return (
    <section className={styles.pagina}>
      <FaixaTitulo />

      {erro && (
        <div className={styles.aviso} role="alert">
          <p className={styles.avisoTexto}>
            Não foi possível carregar as máquinas: {erro}
          </p>
          <button
            type="button"
            className={styles.avisoBotao}
            onClick={() => void buscarMaquinas()}
          >
            Tentar novamente
          </button>
        </div>
      )}

      {carregando ? (
        <div
          className={styles.grade}
          aria-busy="true"
          aria-label="Carregando equipamentos"
        >
          {[0, 1, 2, 3, 4, 5].map((indice) => (
            <div key={indice} className={styles.esqueleto} />
          ))}
        </div>
      ) : maquinas.length === 0 && !erro ? (
        <div className={styles.grade}>
          <div className={styles.vazio}>
            <h2 className={styles.vazioTitulo}>
              Nenhuma máquina encontrada
            </h2>
            <p className={styles.vazioTexto}>
              Cadastre um equipamento para vê-lo listado aqui.
            </p>
          </div>
        </div>
      ) : (
        <div className={styles.grade}>
          {maquinas.map((maquina) => (
            <CardMaquina key={maquina.id} maquina={maquina} aoAbrir={(id) => setMaquinaSelecionada(String(id))} />
          ))}
        </div>
      )}
      {maquinaSelecionada && (
        <div
          className="fixed inset-0 z-[1000] flex items-center justify-center overflow-y-auto bg-black/60 p-4"
          role="presentation"
          onMouseDown={() => setMaquinaSelecionada(null)}
        >
          <section
            className="relative my-auto max-h-[calc(100dvh-2rem)] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white p-4 shadow-2xl sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label="Detalhes da máquina"
            onMouseDown={(evento) => evento.stopPropagation()}
          >
            <button type="button" className="absolute right-4 top-3 z-10 text-3xl text-gray-600" aria-label="Fechar detalhes" onClick={() => setMaquinaSelecionada(null)}>×</button>
            <DetalhesMaquinaPage id={maquinaSelecionada} />
          </section>
        </div>
      )}
    </section>
  );
}
