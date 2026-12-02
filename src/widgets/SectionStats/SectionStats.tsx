import styles from "./SectionStats.module.scss";
import { StatsCard } from "@/entities";

export function SectionStats() {
  return (
    <section className={styles.statsList}>
      <StatsCard value="250+" description="Courses by our best mentors" />
      <StatsCard value="100+" description="Experienced mentors" />
      <StatsCard value="200+" description="Users learning something new" />
      <StatsCard value="200+" description="Users learning something new" />
    </section>
  );
}
