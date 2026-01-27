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
} from "@/."

function ArticleEditPage() {
  return (
    <main className={styles.main}>
      <Header />
      <Banner />
      <Stats />
      <CtegotySection />
      <CourseSection />
      <UserSection />
      <InfoSection />
      <Footer />
    </main>
  );
}

export default ArticleEditPage;
