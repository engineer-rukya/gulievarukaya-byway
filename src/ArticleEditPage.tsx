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
  Heading,
} from "@/components";

function ArticleEditPage() {
  return (
    <main className={styles.main}>
      <header className={styles.container}>
        <Header />
      </header >
      <section className={styles.container}>
        <Banner />
      </section  >
      <section className={styles.container}>
        <Stats />
      </section >
      <section className={styles.container}>
        <Heading title="Top Categories" />
      </section >
      <section className={styles.container}>
        <CategoriesList />
      </section  >
      <section className={styles.container}>
        <Heading title="Top Courses" />
      </section >
      <section className={styles.container}>
        <CoursesList />
      </section  >
      <section className={styles.container}>
        <Heading title="Top Instructors" />
      </section >
      <section className={styles.container}>
        <UserCard />
      </section  >
      <section className={styles.infoSection} >
        <InfoSection />
      </section>
      <footer className={styles.container}>
        <Footer />
      </footer>
    </main>
  );
}

export default ArticleEditPage;
