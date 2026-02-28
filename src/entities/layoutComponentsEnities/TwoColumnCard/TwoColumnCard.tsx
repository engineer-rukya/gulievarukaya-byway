import clsx from "clsx";
import styles from "./TwoColumnCard.module.scss";

export interface TwoColumnCardProps {
  id: number;
  title: string;
  text: string;
  columnPosition?: "left" | "right";
}

export function TwoColumnCard({ id, title, text, columnPosition = "left" }: TwoColumnCardProps) {
  return (
    <article
      className={clsx(styles.card, columnPosition === "right" && styles.reverse)}
      data-block-id={id}
    >
      <div className={styles.content}>
        <div className={styles.textBlock}>
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.text}>{text}</p>
        </div>
      </div>
    </article>
  );
}