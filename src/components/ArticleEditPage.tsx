import { Header } from "./Header/Header"
import { Footer } from "./Footer/Footer"
import { Categories } from "./Categories/Categories"
import { UserCard } from "./UserCard/UserCard"
import { Courses } from "./Courses/Courses"
import { Stats } from "./Stats/Stats"
import { Posters } from "./Poster/Posters"
import { Block } from "./Block/Block"
import { Block2 } from "./Block2/Block2"

import man from "../assets/img/man.png"
import sta_1 from "../assets/img/student-avatar-frame_1.png"
import sta_2 from '../assets/img/student-avatar-frame_2.png'
import sta_3 from '../assets/img/student-avatar-frame_3.png'
import stats from '../assets/img/stats-container.png'
import criclelogo from '../assets/icon/circle.svg'
import coverlogo from '../assets/img/cover.jpg'
import avatar from '../assets/img/avatar.jpg'
import photo from '../assets/img/photo.png'

import styles from './ArticleEditPage.module.scss'



export function FunHeader() {
  return (
    <Header />
  )
}

export function FunFooter() {
  return (
    <Footer />
  )
}

export function FunPosters() {
  return (
    <Posters
      title='Unlock Your potential with Byway'
      textblock='Welcome to Byway, where learning knows no bounds.We believe that education is the key to personal and professional growth,and were here to guide you on your journey to success.'
      img1={sta_1}
      img2={sta_2}
      img3={sta_3}
      img4={stats}
    />
  )
}

export function FunStats() {
  return (
    <Stats
      kolvo='250+'
      title='Courses by our best mentors'
    />
  )
}
export function FunBlockr() {
  return (
    <Block title="Become an Instructor"
      textblock="Instructors from around the world teach millions of students on Byway. We provide the tools and skills to teach what you love."
      img={photo}
    />
  )
}
export function FunBlockr2() {
  return (
    <Block2 title="Transform your life through education"
      textblock="ILearners around the world are launching new careers, advancing in their fields, and enriching their lives."
      img={man}
    />
  )
}
export function FunCategories() {
  return (
    <Categories href="#" img={criclelogo}
      title='Astrology'
      kolvo='11 Courses'
    />
  )
}
export function FunUserCard() {
  return (
    <UserCard avatarUrl={avatar}
      name='Ronald Richards'
      title='UI/UX Drsinger' />
  )
}
export function FunCourses() {
  return (
    <Courses avatarUrl={coverlogo}
      title='By Ronald Richards'
      discription='Beginner’s Guide to Desig'
      price='$149.9'
    />
  )
}



function ArticleEditPage() {

  return (
    <main className={styles.main}>
      <div className={styles.content}>
        <FunHeader />
        <div className={styles.posters}>
          <FunPosters />
        </div>
        <div className={styles.stats}>
          <FunStats />
          <FunStats />
          <FunStats />
        </div>
        <p className={styles.blokname}>Top Categories</p>
        <div className={styles.categories}>
          < FunCategories />
          < FunCategories />
          < FunCategories />
          < FunCategories />
        </div>
        <p className={styles.blokname}>Top Courses</p>
        <div className={styles.courses}>
          <FunCourses />
          <FunCourses />
          <FunCourses />
          <FunCourses />
        </div>
        <p className={styles.blokname}>Top Instructors</p>

        <div className={styles.cartsApp}>
          <FunUserCard />
          <FunUserCard />
          <FunUserCard />
          <FunUserCard />
        </div>
        <FunBlockr />
        <FunBlockr2 />
        <Footer />
      </div>
    </main>
  )
}

export default ArticleEditPage
