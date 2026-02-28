import styles from "./ColumnsWithImageCard.module.scss";

export interface ColumnsWithImageProps {
  id: number;
  title: string;
  text: string;
  image: string;
}

export function ColumnsWithImageCard({
  id,
  title,
  text,
  image,
}: ColumnsWithImageProps) {
  return (
    <article className={styles.card} data-block-id={id}>
      <div className={styles.left}>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.text}>{text}</p>
      </div>

      <div className={styles.right}>
        <img src={image} alt={title} />
      </div>
    </article>
  );
}