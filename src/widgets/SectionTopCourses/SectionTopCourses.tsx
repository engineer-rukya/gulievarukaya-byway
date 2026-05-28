import styles from "./SectionTopCourses.module.scss";
import { CourseCard } from "@/entities";
import { ButtonDefualt, useAppSelector } from "@/shared";

type Props = {
  showTitle?: boolean;
};

export function SectionTopCourses({ showTitle = true }: Props) {
  const { data: courses, loading, error } = useAppSelector((state) => state.courses);

  if (loading) return <p>Loading...</p>;

  if (error) return <p>Error: {error}</p>;

  if (!courses || courses.length === 0) {
    return <p>Нет курсов</p>;
  }
  return (
    <section className={styles.courseSection}>
      {showTitle && (
        <div className={styles.titleBlock}>
          <h2 className={styles.title}>Top Courses</h2>
          <ButtonDefualt herf="/courses/list" label="See all" onClick={() => console.log("See all courses clicked")} />
        </div>
      )}
      <div className={styles.courseCards}>
        {courses.map((course) => (
          <CourseCard
            key={course.id}
            id={course.id}
          />
        ))}
      </div>
    </section>
  )
};
