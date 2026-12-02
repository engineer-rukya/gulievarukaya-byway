import styles from "./HomePage.module.scss";
import {
  SectionHero,
  SectionStats,
  SectionTopCategory,
  SectionTopCourses,
  SectionTopInstructor,
  SectionBecomeInstructor,
} from "@/widgets"
function HomePage() {
  return (
    <>
      <main className={styles.main}>
        <SectionHero />
        <div className={styles.containers}>
          <SectionStats />
          <SectionTopCategory />
          <SectionTopCourses />
          <SectionTopInstructor />
        </div>
        <SectionBecomeInstructor />
      </main>
    </>
  );
}

export default HomePage;
