import type { CSSProperties } from "react";
import type { PontoMensal } from "../utils/agregacoes";
import {
  calcularMaximoEixo,
  marcasDoEixo,
  posicaoVertical,
} from "../utils/grafico";
import comum from "./Cartao.module.css";
import styles from "./GraficoLinha.module.css";

type GraficoLinhaProps = {
  pontos: PontoMensal[];
};

/** Margem lateral (%) para os pontos das pontas não encostarem na borda. */
const MARGEM_LATERAL = 3;

function posicaoHorizontal(indice: number, quantidade: number): number {
  if (quantidade <= 1) return 50;
  return MARGEM_LATERAL + (indice / (quantidade - 1)) * (100 - MARGEM_LATERAL * 2);
}

export default function GraficoLinha({ pontos }: GraficoLinhaProps) {
  const total = pontos.reduce((soma, ponto) => soma + ponto.total, 0);
  const maximo = calcularMaximoEixo(pontos.map((ponto) => ponto.total));
  const marcas = marcasDoEixo(maximo);

  const coordenadas = pontos.map((ponto, indice) => ({
    ...ponto,
    x: posicaoHorizontal(indice, pontos.length),
    y: posicaoVertical(ponto.total, maximo),
  }));

  const pontosLinha = coordenadas
    .map((ponto) => `${ponto.x.toFixed(2)},${ponto.y.toFixed(2)}`)
    .join(" ");
  const areaLinha = `0,100 ${pontosLinha} 100,100`;

  return (
    <article className={comum.cartao}>
      <h2 className={comum.titulo}>Tendência Mensal de Solicitações</h2>

      <div className={comum.corpo}>
        <div className={comum.eixoY} aria-hidden="true">
          <div className={comum.eixoCampo}>
            {marcas.map((valor) => (
              <span
                key={valor}
                className={comum.marcaY}
                style={{ top: `${posicaoVertical(valor, maximo)}%` }}
              >
                {valor}
              </span>
            ))}
          </div>
          <span className={styles.espacoRotulos} />
        </div>

        <div className={styles.plot}>
          <div className={styles.desenho}>
            <div className={styles.campo}>
              <div className={comum.grade} aria-hidden="true">
                {marcas.map((valor) => (
                  <span
                    key={valor}
                    className={`${comum.linhaGrade} ${
                      valor === 0 ? comum.linhaGradeBase : ""
                    }`}
                    style={{ top: `${posicaoVertical(valor, maximo)}%` }}
                  />
                ))}
              </div>

              {total === 0 ? (
                <p className={styles.vazio}>Sem solicitações no período</p>
              ) : (
                <>
                  <div className={styles.traco} aria-hidden="true">
                    <svg
                      className={styles.svg}
                      viewBox="0 0 100 100"
                      preserveAspectRatio="none"
                      focusable="false"
                    >
                      <defs>
                        <linearGradient
                          id="gradiente-tendencia"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop offset="0%" stopColor="#005eb8" stopOpacity="0.22" />
                          <stop
                            offset="100%"
                            stopColor="#005eb8"
                            stopOpacity="0.02"
                          />
                        </linearGradient>
                      </defs>
                      <polygon
                        className={styles.area}
                        points={areaLinha}
                        fill="url(#gradiente-tendencia)"
                      />
                      <polyline
                        className={styles.linha}
                        points={pontosLinha}
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                  </div>

                  <div className={styles.pontos} aria-hidden="true">
                    {coordenadas.map((ponto, indice) => (
                      <span
                        key={ponto.chave}
                        className={styles.ponto}
                        style={
                          {
                            left: `${ponto.x}%`,
                            top: `${ponto.y}%`,
                            "--atraso": `${420 + indice * 90}ms`,
                          } as CSSProperties
                        }
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            <div className={styles.meses} aria-hidden="true">
              {coordenadas.map((ponto) => (
                <span
                  key={ponto.chave}
                  className={styles.mes}
                  style={{ left: `${ponto.x}%` }}
                >
                  {ponto.rotulo}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <p className={styles.somenteLeitor}>
        Solicitações por mês:{" "}
        {pontos.map((ponto) => `${ponto.rotulo}: ${ponto.total}`).join("; ")}.
      </p>
    </article>
  );
}
