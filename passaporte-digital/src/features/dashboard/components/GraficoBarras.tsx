import type { CSSProperties } from "react";
import type { ContagemCategoria } from "../utils/agregacoes";
import {
  calcularMaximoEixo,
  marcasDoEixo,
  posicaoVertical,
} from "../utils/grafico";
import comum from "./Cartao.module.css";
import styles from "./GraficoBarras.module.css";

type GraficoBarrasProps = {
  itens: ContagemCategoria[];
};

export default function GraficoBarras({ itens }: GraficoBarrasProps) {
  const maximo = calcularMaximoEixo(itens.map((item) => item.total));
  const marcas = marcasDoEixo(maximo);

  return (
    <article className={comum.cartao}>
      <h2 className={comum.titulo}>Distribuição por Categoria Técnica</h2>

      {itens.length === 0 ? (
        <p className={styles.vazio}>Sem solicitações no período</p>
      ) : (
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
            <div className={styles.colunas}>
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

              {itens.map((item, indice) => (
                <div key={item.categoria} className={styles.coluna}>
                  <span
                    className={styles.barra}
                    title={`${item.categoria}: ${item.total}`}
                    style={
                      {
                        height: `${(item.total / maximo) * 100}%`,
                        "--atraso": `${indice * 80}ms`,
                      } as CSSProperties
                    }
                  />
                </div>
              ))}
            </div>

            <div className={styles.rotulos} aria-hidden="true">
              {itens.map((item) => (
                <span
                  key={item.categoria}
                  className={styles.rotulo}
                  title={item.categoria}
                >
                  {item.categoria}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      <p className={styles.somenteLeitor}>
        Solicitações por categoria técnica:{" "}
        {itens.map((item) => `${item.categoria}: ${item.total}`).join("; ")}.
      </p>
    </article>
  );
}
