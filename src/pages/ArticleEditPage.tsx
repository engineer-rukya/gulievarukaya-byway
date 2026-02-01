import styles from "./ArticleEditPage.module.scss";
import {
  Header,
  Footer,
  CtegotySection,
  UserSection,
  CourseSection,
  Stats,
  Banner,
  InfoSection,
} from "@/widgets"

function HomePage() {
  return (
    <div className={styles.content}>
      <Header />
      <main className={styles.main}>
        <Banner />
        <Stats />
        <CtegotySection />
        <CourseSection />
        <UserSection />
        <InfoSection />
      </main>
      <Footer />
    </div>
  );
}

export default HomePage;
