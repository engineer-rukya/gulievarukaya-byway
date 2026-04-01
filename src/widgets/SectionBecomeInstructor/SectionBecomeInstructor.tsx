import { InstructorCard } from "@/entities"
import styles from "./SectionBecomeInstructor.module.scss"
import { useAppContext } from "@/context/hooks";

export function SectionBecomeInstructor() {
  const { instructors } = useAppContext();
  return (
    <section className={styles.container}>
      {instructors.map((instructor) => (
        <InstructorCard
          key={instructor.id}
          id={instructor.id}
        />
      ))}
    </section>
  );
}
