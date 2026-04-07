import clsx from "clsx";
import styles from "./SectionBecomeInstructor.module.scss";
import { ButtonDefualt } from "@/shared";
import { useAppContext } from "@/context/hooks";


export function SectionBecomeInstructor() {
  const { instructors } = useAppContext();

  return (
    <section className={styles.container}>
      {instructors.map((instructor) => {
        const {
          id,
          title,
          textblock,
          img,
          imagePosition = "left",
          buttonTitle,
        } = instructor;

        return (
          <article
            key={id}
            className={clsx(
              styles.infoSection,
              imagePosition === "right" && styles.reverse
            )}
            data-block-id={id}
          >
            <img className={styles.img} src={img} alt={title} />

            <div className={styles.content}>
              <div className={styles.textBlock}>
                <p className={styles.title}>{title}</p>
                <p className={styles.textblock}>{textblock}</p>
              </div>

              {buttonTitle && <ButtonDefualt herf="#" label={buttonTitle} />}
            </div>
          </article>
        );
      })}
    </section>
  );
}