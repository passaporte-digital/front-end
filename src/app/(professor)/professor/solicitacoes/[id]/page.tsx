import DetalheSolicitacao from "../DetalheSolicitacao";
import styles from "./page.module.css";

export default async function SolicitacaoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <div className={styles.overlay}>
    <section className={styles.modal} role="dialog" aria-modal="true" aria-label="Detalhes da solicitação">
      <DetalheSolicitacao id={id} />
    </section>
  </div>;
}
