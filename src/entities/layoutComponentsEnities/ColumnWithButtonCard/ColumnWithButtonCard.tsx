import styles from "./ColumnWithButtonCard.module.scss";

export interface ColumnWithButtonCardProps {
  id: number;
  title: string;
  text: string;
}


export function ColumnWithButtonCard({ id, title, text }: ColumnWithButtonCardProps) {
  return (
    <article className={styles.card} data-block-id={id}>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.text}>{text}</p>
    </article>
  );
}