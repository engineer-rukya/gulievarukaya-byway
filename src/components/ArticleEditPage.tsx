import { Header } from "./Header/Header";
import { Footer } from "./Footer/Footer";
import { CategoriesList } from "./Categories/Categories";
import { UserCard } from "./UserCard/UserCard";
import { CoursesList } from "./Courses/Courses";
import { Stats } from "./Stats/Stats";
import { Posters } from "./Poster/Posters";
import { Block } from "./Block/Block";
import { Heading } from "./Heading/Heading";
import styles from "./ArticleEditPage.module.scss";

function ArticleEditPage() {
  return (
    <main className={styles.main}>
        <header className={styles.container}>
          <Header />
        </header >
        <article  className={styles.container}>
          <Posters />
        </article  >
        <section className={styles.container}>
          <Stats />
        </section >
        <section className={styles.container}>
          <Heading title="Top Categories" />
        </section >
        <article  className={styles.container}>
          <CategoriesList />
        </article  >
        <section className={styles.container}>
          <Heading title="Top Courses" />
        </section >
        <article  className={styles.container}>
          <CoursesList />
        </article  >
        <section className={styles.container}>
          <Heading title="Top Instructors" />
        </section >
        <article  className={styles.container}>
          <UserCard />
        </article  >
        <article className={styles.block} >
          <Block />
        </article>
        <footer className={styles.container}>
          <Footer />
        </footer>
    </main>
  );
}

export default ArticleEditPage;
