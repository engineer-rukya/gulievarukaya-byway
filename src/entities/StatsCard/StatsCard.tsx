import styles from "./StatsCard.module.scss";

type StatParams = {
  description: string;
  value: string;
};

export function StatsCard({ description, value }: StatParams) {
  return (
        <article className={styles.statsCard}>
          <p className={styles.value}>{value}</p>
          <p className={styles.description}>{description}</p>
        </article>
      )
}

