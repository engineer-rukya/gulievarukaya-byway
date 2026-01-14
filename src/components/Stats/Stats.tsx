import styles from "./Stats.module.scss";

type Stat = {
  id: number;
  title: string;
  kolvo: string;
};

const stats: Stat[] = [
  { id: 1, kolvo: "57+", title: "Instructors" },
  { id: 2, kolvo: "120K", title: "Students" },
  { id: 3, kolvo: "35", title: "Courses" },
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
