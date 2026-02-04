import styles from "./HomePage.module.scss";
import {
  Header,
  SectionHero,
  SectionStats,
  SectionTopCtegoty,
  SectionTopCourse,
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
        <SectionTopCourse />
        <SectionTopInstructor />
        <SectionBecomeInstructor />
      </main>
      <Footer />
    </>
  );
}

export default HomePage;
