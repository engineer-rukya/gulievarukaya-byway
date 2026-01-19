import styles from "./Stats.module.scss";

type StatParams = {
  id: number;
  title: string;
  kolvo: string;
};

const stats: StatParams[] = [
  { id: 1, kolvo: "250+", title: "Courses by our best mentors" },
  { id: 2, kolvo: "100+", title: "Experienced mentors" },
  { id: 3, kolvo: "200+", title: "Users learning something new" },
];

export function Stats() {
  return (
    <div className={styles.statsList}>
      {stats.map((stat) => (
        <div key={stat.id} className={styles.root} data-stat-id={stat.id}>
          <p className={styles.kolvo}>{stat.kolvo}</p>
          <p className={styles.title}>{stat.title}</p>
        </div>
      ))}
    </div>
  );
}
