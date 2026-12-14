import styles from "./page.module.css";

const COLUNAS = ["tipo", "descricao", "data", "responsavel", "celulaStatus"] as const;
const LINHAS = [1, 2, 3, 4, 5, 6];

export default function EsqueletoSolicitacoes() {
  return (
    <div className={styles.tabelaArea} role="status">
      <span className={styles.somenteLeitor}>Carregando suas solicitações...</span>
      <div className={styles.rolagem} aria-hidden="true">
        <table className={`${styles.tabela} ${styles.tabelaEsqueleto}`}>
          <thead>
            <tr>
              {COLUNAS.map((coluna) => (
                <th key={coluna}><span className={`${styles.esqueleto} ${styles.barraEsqueleto}`} /></th>
              ))}
            </tr>
          </thead>
          <tbody>
            {LINHAS.map((linha) => (
              <tr key={linha}>
                {COLUNAS.map((coluna) => (
                  <td key={coluna} className={styles[coluna]}>
                    <span className={`${styles.esqueleto} ${
                      coluna === "celulaStatus" ? styles.statusEsqueleto : styles.barraEsqueleto
                    }`} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
