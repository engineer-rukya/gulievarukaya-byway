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
} from "@/widgets"

function HomePage() {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <SectionHero />
        <SectionStats />
        <SectionTopCategory />
        <SectionTopCourses />
        <SectionTopInstructor />
        <SectionBecomeInstructor />
      </main>
      <Footer />
    </>
  );
}

export default HomePage;
