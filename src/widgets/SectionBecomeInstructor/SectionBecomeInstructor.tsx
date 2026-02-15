import { mockInstructor } from "@/shared/mocks/instructor"
import { InstructorCard } from "@/entities"
import styles from "./SectionBecomeInstructor.module.scss"

export function SectionBecomeInstructor() {
  return (
    <section className={styles.container}>
      {mockInstructor.map((block) => (
        <InstructorCard
          key={block.id}
          title={block.title}
          textblock={block.textblock}
          img={block.img}
          imagePosition={block.imagePosition}
          buttonTitle={block.buttonTitle} id={0}
        />
      ))}
    </section>
  );
}
