import styles from "./HorizontalScrollingCard.module.scss";

export interface HorizontalScrollingCardProps {
  id: number;
  title: string;
  text: string;
}


export function HorizontalScrollingCard({ id, title, text }: HorizontalScrollingCardProps) {
  return (
    <article className={styles.card} data-block-id={id}>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.text}>{text}</p>
    </article>
  );
}