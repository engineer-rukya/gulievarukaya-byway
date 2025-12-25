import { Header } from "./Header/Header"
import { Footer } from "./Footer/Footer"
import { CategoriesList } from "./Categories/Categories"
import { UserCard } from "./UserCard/UserCard"
import { CoursesList } from "./Courses/Courses"
import { Stats } from "./Stats/Stats"
import { Posters } from "./Poster/Posters"
import { Block } from "./Block/Block"

import styles from './ArticleEditPage.module.scss'



// export function FunHeader() {
//   return (
//     <Header />
//   )
// }

// export function FunFooter() {
//   return (
//     <Footer />
//   )
// }

// export function FunPosters() {
//   return (
//     <Posters />
//   )
// }

// export function FunStats() {
//   return (
//     <Stats />
//   )
// }
// export function FunBlockr() {
//   return (
//     <Block />
//   )
// }

// export function FunCategories() {
//   return (
//     <CategoriesList />
//   )
// }
// export function FunUserCard() {
//   return (
//     <UserCard />
//   )
// }
// export function FunCourses() {
//   return (
//     <CoursesList />
//   )
// }



function ArticleEditPage() {

  return (
    <main className={styles.main}>
      <div className={styles.content}>
        <Header />
        <div className={styles.posters}>
          <Posters />
        </div>
        <div className={styles.stats}>
          <Stats />
        </div>
        <p className={styles.blokname}>Top Categories</p>
        <div className={styles.categories}>
          < CategoriesList />
        </div>
        <p className={styles.blokname}>Top Courses</p>
        <div className={styles.courses}>
          <CoursesList />
        </div>
        <p className={styles.blokname}>Top Instructors</p>

        <div className={styles.cartsApp}>
          <UserCard />
        </div>
        <Block />
        <Footer />
      </div>
    </main>
  )
}

export default ArticleEditPage
