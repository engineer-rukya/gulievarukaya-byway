import { InstructorCard } from "@/entities"
import styles from "./SectionBecomeInstructor.module.scss"
import { useMockContext } from "@/context/hooks";

export function SectionBecomeInstructor() {
  const {instructors} = useMockContext();
  return (
    <section className={styles.container}>
      {instructors.map((block) => (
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
