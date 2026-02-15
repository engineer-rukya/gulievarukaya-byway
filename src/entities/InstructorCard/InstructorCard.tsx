import clsx from "clsx";
import styles from "./InstructorCard.module.scss";
import { Button } from "@/shared";

export type InstructorCardData = {
  id: number;
  title: string;
  textblock: string;
  img: string;
  imagePosition?: "left" | "right";
  buttonTitle?: string;
};

export function InstructorCard({
    id,
    title,
    textblock,
    img,
    imagePosition = "left",
    buttonTitle,
}: InstructorCardData) {
  return (
        <article
          className={clsx(
            styles.infoSection,
            imagePosition === "right" && styles.reverse
          )}
          data-block-id={id}
        >
          <img className={styles.img} src={img} alt={title} />

          <div className={styles.container}>
            <div className={styles.textBlock}>
              <p className={styles.title}>{title}</p>
              <p className={styles.textblock}>{textblock}</p>
            </div>
            <Button label={buttonTitle} />
          </div>
          </article>
  );
}
