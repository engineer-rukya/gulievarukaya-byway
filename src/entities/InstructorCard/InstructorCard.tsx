import clsx from "clsx";
import styles from "./InstructorCard.module.scss";
import { Button } from "@/shared";
import { useAppSelector } from "@/shared/hooks/hooks";


export interface InstructorCardProps {
  id: number;
}

export function InstructorCard({ id }: InstructorCardProps) {
  const instructors = useAppSelector((state) => state.instructors);

  const instructor = instructors.find((i) => i.id === id);

  if (!instructor) return null;

  const { title, textblock, img, imagePosition = "left", buttonTitle } = instructor;

  return (
    <article
      className={clsx(
        styles.infoSection,
        imagePosition === "right" && styles.reverse
      )}
      data-block-id={id}
    >
      <img className={clsx(styles.img)} src={img} alt={title} />

      <div className={clsx(styles.container)}>
        <div className={clsx(styles.textBlock)}>
          <p className={clsx(styles.title)}>{title}</p>
          <p className={clsx(styles.textblock)}>{textblock}</p>
        </div>
        {buttonTitle && <Button label={buttonTitle} />}
      </div>
    </article>
  );
}