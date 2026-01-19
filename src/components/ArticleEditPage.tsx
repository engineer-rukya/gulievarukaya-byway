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
      <div className={styles.content}>
        <div className={styles.header}>
          <Header />
        </div>
        <div className={styles.posters}>
          <Posters />
        </div>
          <div className={styles.stats}>
            <Stats />
          </div>
          <div className={styles.heading}>
            <Heading title="Top Categories" />
          </div>
          <div className={styles.categories}>
            <CategoriesList />
          </div>
          <div className={styles.heading}>
            <Heading title="Top Courses" />
          </div>
          <div className={styles.courses}>
            <CoursesList />
          </div>
          <div className={styles.heading}>
            <Heading title="Top Instructors" />
          </div>

          <div className={styles.userCards}>
            <UserCard />
          </div>
        <Block />
        <Footer />
        </div>
    </main>
  );
}

export default ArticleEditPage;
