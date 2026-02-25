import styles from "./SectionTopCourses.module.scss";
import { CourseCard } from "@/entities";
import { Button } from "@/shared";
import { useMockContext } from "@/context/hooks";

export function SectionTopCourses() {
  const {courses} = useMockContext();
  return (
    <section className={styles.courseSection}>
      <div className={styles.titleBlock}>
        <h2 className={styles.title}>Top Courses</h2>
        <Button label="See all" onClick={() => console.log("See all courses clicked")}/>
        </div>
      <div className={styles.courseCards}>
        {courses.map((course) => (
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
