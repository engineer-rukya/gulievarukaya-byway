import styles from "./ArticleEditPage.module.scss";
import {
  Header,
  Footer,
  CategoriesList,
  UserCard,
  CoursesList,
  Stats,
  Banner,
  InfoSection,
} from "@/components";

function ArticleEditPage() {
  return (
    <main className={styles.main}>
        <Header />
        <Banner />
        <Stats />
        <CategoriesList />
        <CoursesList />
        <UserCard />
        <InfoSection />
        <Footer />
    </main>
  );
}

export default ArticleEditPage;
