import type { CSSProperties } from "react";
import type { FatiaStatus } from "../utils/agregacoes";
import comum from "./Cartao.module.css";
import styles from "./GraficoPizza.module.css";

type GraficoPizzaProps = {
  fatias: FatiaStatus[];
};

/** Monta o `conic-gradient` das fatias começando às 3h (igual ao mock). */
function montarGradiente(fatias: FatiaStatus[], total: number): string {
  let acumulado = 0;

  const paradas = fatias.map((fatia) => {
    const inicio = (acumulado / total) * 100;
    acumulado += fatia.total;
    const fim = (acumulado / total) * 100;
    return `${fatia.cor} ${inicio}% ${fim}%`;
  });

  return `conic-gradient(from 90deg, ${paradas.join(", ")})`;
}

export default function GraficoPizza({ fatias }: GraficoPizzaProps) {
  const total = fatias.reduce((soma, fatia) => soma + fatia.total, 0);

  const descricao = fatias
    .map((fatia) => `${fatia.rotulo}: ${fatia.total}`)
    .join(", ");

  return (
    <article className={comum.cartao}>
      <h2 className={comum.titulo}>Estado dos Equipamentos</h2>

      <div className={styles.conteudo}>
        {total === 0 ? (
          <p className={styles.vazio}>Nenhum equipamento cadastrado</p>
        ) : (
          <>
            <div className={styles.areaPizza}>
              {/* from 90deg: começa às 3h, igual ao mock */}
              <div
                className={styles.pizza}
                role="img"
                aria-label={`Máquinas por situação — ${descricao}`}
                style={{ background: montarGradiente(fatias, total) }}
              />
            </div>

            <ul className={styles.legenda}>
              {fatias.map((fatia, indice) => (
                <li
                  key={fatia.chave}
                  className={styles.item}
                  style={
                    {
                      "--atraso": `${560 + indice * 90}ms`,
                    } as CSSProperties
                  }
                >
                  <span
                    className={styles.bolinha}
                    style={{ background: fatia.cor }}
                    aria-hidden="true"
                  />
                  {fatia.rotulo} ({fatia.total})
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </article>
  );
}
