"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { maquinaService } from "./maquinaService";
import { USAR_DADOS_DEMO, listarMaquinasDemo } from "./dadosDemo";
import type { Maquina } from "./maquina";
import { FaixaTitulo } from "./FaixaTitulo";
import styles from "./maquinas.module.css";

const IMAGEM_FALLBACK = "/images/maquinas/sem-imagem.svg";

/** Fonte única da listagem: demo ou API, conforme a flag em `dadosDemo.ts`. */
async function carregarMaquinas(): Promise<Maquina[]> {
  if (USAR_DADOS_DEMO) return listarMaquinasDemo();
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

function CardMaquina({ maquina }: { maquina: Maquina }) {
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

        <Link
          href={`/professor/maquinas/${maquina.id}`}
          className={styles.botao}
        >
          Ver Detalhes
        </Link>
      </div>
    </article>
  );
}

export default function MaquinasPage() {
  const [maquinas, setMaquinas] = useState<Maquina[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  async function buscarMaquinas() {
    setCarregando(true);
    setErro(null);
    try {
      const dados = await carregarMaquinas();
      setMaquinas(dados);
    } catch (e) {
      setErro(
        e instanceof Error
          ? e.message
          : "Erro ao conectar à API (http://localhost:8080/maquinas)"
      );
      setMaquinas([]);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    let cancelado = false;

    carregarMaquinas()
      .then((dados) => {
        if (!cancelado) setMaquinas(dados);
      })
      .catch((e: unknown) => {
        if (cancelado) return;
        setErro(
          e instanceof Error
            ? e.message
            : "Erro ao conectar à API (http://localhost:8080/maquinas)"
        );
        setMaquinas([]);
      })
      .finally(() => {
        if (!cancelado) setCarregando(false);
      });

    return () => {
      cancelado = true;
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
            onClick={buscarMaquinas}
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
            <CardMaquina key={maquina.id} maquina={maquina} />
          ))}
        </div>
      )}
    </section>
  );
}
