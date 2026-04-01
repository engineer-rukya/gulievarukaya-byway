import styles from "./HomePage.module.scss";
import {
  Header,
  SectionHero,
  SectionStats,
  SectionTopCategory,
  SectionTopCourses,
  SectionTopInstructor,
  SectionBecomeInstructor,
  Footer,
  Counter
} from "@/widgets"

function HomePage() {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <SectionHero />
        <div className={styles.containers}>
          <Counter />
          <SectionStats />
          <SectionTopCategory />
          <SectionTopCourses />
          <SectionTopInstructor />
        </div>
        <SectionBecomeInstructor />
      </main>
      <Footer />
    </>
  );
}

export default HomePage;
