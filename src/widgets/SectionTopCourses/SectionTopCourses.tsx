import styles from "./SectionTopCourses.module.scss";
import { CourseCard } from "@/entities";
import { mockCourses } from "@/shared/mocks/courses"
import { Button } from "@/shared";

export function SectionTopCourses() {
  return (
    <section className={styles.courseSection}>
      <div className={styles.titleBlock}>
        <h2 className={styles.title}>Top Courses</h2>
        <Button label="See all" />
        </div>
      <div className={styles.courseCards}>
        {mockCourses.map((course) => (
          <CourseCard
            key={course.id}
            courseImgUrl={course.courseImgUrl}
            title={course.title}
            discription={course.discription}
            price={course.price}
          />
        ))}
      </div>
    </section>
  )
};
