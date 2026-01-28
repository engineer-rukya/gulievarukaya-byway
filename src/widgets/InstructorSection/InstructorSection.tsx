import clsx from "clsx";
import styles from "./InstructorSection.module.scss";
import { Button } from "@/shared";
import { menImg, womenImg } from "@/assets";

type InfoSectionData = {
  id: number;
  title: string;
  textblock: string;
  img: string;
  imagePosition?: "left" | "right";
  buttonTitle?: string;
};

const blocks: InfoSectionData[] = [
  {
    id: 1,
    title: "Become an instructor",
    textblock:
      "Instructors from around the world teach millions of students on Byway. We provide the tools and skills to teach what you love.",
    img: womenImg,
    imagePosition: "left",
    buttonTitle: "Start your instructor journey",

  },
  {
    id: 2,
    title: "Transform your life through education",
    textblock:
      "Learners around the world are launching new careers, advancing in their fields, and enriching their lives.",
    img: menImg,
    imagePosition: "right",
    buttonTitle: "Checkout courses",
  },
];

export function InfoSection() {
  return (
    <>
      {blocks.map((block) => (
        <section
          key={block.id}
          className={clsx(
            styles.infoSection,
            block.imagePosition === "right" && styles.reverse
          )}
          data-block-id={block.id}
        >
          <img className={styles.img} src={block.img} alt={block.title} />

          <div className={styles.container}>
            <div className={styles.textBlock}>
              <p className={styles.title}>{block.title}</p>
              <p className={styles.textblock}>{block.textblock}</p>
            </div>
            <Button title={block.buttonTitle} />
          </div>
        </section>
      ))}
    </>
  );
}
