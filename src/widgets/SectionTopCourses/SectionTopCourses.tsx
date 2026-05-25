import styles from "./SectionTopCourses.module.scss";
import { CourseCard } from "@/entities";
import { ButtonDefualt } from "@/shared";
import { useAppSelector } from "@/shared/hooks/hooks";

type Props = {
  showTitle?: boolean;
};

export function SectionTopCourses({ showTitle = true }: Props) {
  const { data: courses, loading, error } = useAppSelector((state) => state.courses);

  if (loading) return <div><p>Loading...</p></div>;

  if (error) return <div><p>Error: {error}</p></div>;

  if (!courses || courses.length === 0) {
    return <div><p>Нет курсов</p></div>;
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
