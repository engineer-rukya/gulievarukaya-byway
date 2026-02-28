import styles from "./MoveCardsCard.module.scss";

export interface MoveCardsProps {
  id: number;
  title: string;
  text: string;
}

export function MoveCardsCard({ id, title, text }: MoveCardsProps) {
  return (
    <article className={styles.card} data-block-id={id}>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.text}>{text}</p>
    </article>
  );
}