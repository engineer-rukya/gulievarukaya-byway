import styles from "./Stats.module.scss";

type StatParams = {
  id: number;
  title: string;
  count: string;
};

const stats: StatParams[] = [
  { id: 1, count: "250+", title: "Courses by our best mentors" },
  { id: 2, count: "100+", title: "Experienced mentors" },
  { id: 3, count: "200+", title: "Users learning something new" },
];

export function Stats() {
  return (
    <section className={styles.statsList}>
      {stats.map((stat) => (
        <article key={stat.id} className={styles.statsBlock} data-stat-id={stat.id}>
          <p className={styles.count}>{stat.count}</p>
          <p className={styles.title}>{stat.title}</p>
        </article>
      ))}
    </section>
  );
}
