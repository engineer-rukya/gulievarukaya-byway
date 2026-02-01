import styles from "./CourseSection.module.scss";
import { TitleBlock, CoursCard } from "@/entities";
import { coverImg } from "@/assets";

export const course = [
  {
    id: 1,
    title: "TypeScript Pro",
    discription: "Beginner’s Guide to Design",
    price: 3990,
    courseImgUrl: coverImg,
  },
  {
    id: 2,
    title: "React Mastery",
    discription: "Освой React с нуля до профи",
    price: 4990,
    courseImgUrl: coverImg,
  },
  {
    id: 3,
    title: "Node.js Essentials",
    discription: "Backend для начинающих",
    price: 2990,
    courseImgUrl: coverImg,
  },
  {
    id: 4,
    title: "Node.js Essentials",
    discription: "Backend для начинающих",
    price: 2990,
    courseImgUrl: coverImg,
  },
];

export function CourseSection() {
  return (
    <section className={styles.courseSection}>
      <TitleBlock title="Top Courses" />
      <div className={styles.courseBlock}>
        {course.map((course) => (
          <CoursCard
            courseImgUrl={course.courseImgUrl}
            title={course.title}
            discription={course.discription}
            price={course.price}
            key={course.id}
          />
        ))}
      </div>
    </section>
  )
};
