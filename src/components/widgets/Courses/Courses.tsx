import styles from "./Courses.module.scss";
import { coverImg } from "@/assets"
import { Heading } from "@/components";

type Course = {
  id: number;
  title: string;
  discription: string;
  price: number;
  avatarUrl: string;
};

const courses: Course[] = [
  {
    id: 1,
    title: "TypeScript Pro",
    discription: "Beginner’s Guide to Design",
    price: 3990,
    avatarUrl: coverImg,
  },
  {
    id: 2,
    title: "React Mastery",
    discription: "Освой React с нуля до профи",
    price: 4990,
    avatarUrl: coverImg,
  },
  {
    id: 3,
    title: "Node.js Essentials",
    discription: "Backend для начинающих",
    price: 2990,
    avatarUrl: coverImg,
  },
  {
    id: 4,
    title: "Node.js Essentials",
    discription: "Backend для начинающих",
    price: 2990,
    avatarUrl: coverImg,
  },
];

export function CoursesList() {
  return (
    <section className={styles.coursesList}>
      <article className={styles.heading}>
        <Heading title="Top Courses" />
      </article >
      <div className={styles.cardsWrapper}>
        {courses.map((course) => (
          <article key={course.id} className={styles.root} data-course-id={course.id}>
            <img
              className={styles.img}
              src={course.avatarUrl}
              alt={`${course.title} cover`}
            />
            <div className={styles.textBlock}>
              <p className={styles.discription}>{course.discription}</p>
              <p className={styles.title}>{course.title}</p>
              <p className={styles.price}>{course.price} ₽</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
