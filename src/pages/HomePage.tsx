import styles from "./HomePage.module.scss";
import {
  Header,
  SectionHero,
  SectionStats,
  SectionTopCtegoty,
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
        <SectionTopCtegoty />
        <SectionTopCourses />
        <SectionTopInstructor />
        <SectionBecomeInstructor />
      </main>
      <Footer />
    </>
  );
}

export default HomePage;
