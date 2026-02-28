import styles from "./OneColumnCard.module.scss";

export interface OneColumnCardProps {
  id: number;
  title: string;
  text: string;
}       


export function OneColumnCard({ id, title, text }: OneColumnCardProps) {
  return (
    <article className={styles.card} data-block-id={id}>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.text}>{text}</p>
    </article>
  );
}