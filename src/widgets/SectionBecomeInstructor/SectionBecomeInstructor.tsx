import { InstructorCard } from "@/entities"
import styles from "./SectionBecomeInstructor.module.scss"
import { useAppContext } from "@/context/hooks";

export function SectionBecomeInstructor() {
  const { instructors } = useAppContext();
  return (
    <section className={styles.container}>
      {instructors.map((block) => (
        <InstructorCard
          key={block.id}
          id={block.id}
        />
      ))}
    </section>
  );
}
