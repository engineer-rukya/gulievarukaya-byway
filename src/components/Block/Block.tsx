import styles from "./Block.module.scss";
import { Button } from "../Button/Button";
import blockImg1 from "../../assets/img/photo.png";
import blockImg2 from "../../assets/img/man.png";

type BlockData = {
  id: number;
  title: string;
  textblock: string;
  img: string;
  imagePosition?: "left" | "right";
  buttonTitle?: string ;
};

const blocks: BlockData[] = [
  {
    id: 1,
    title: "Become an instructor",
    textblock:
      "Instructors from around the world teach millions of students on Byway. We provide the tools and skills to teach what you love.",
    img: blockImg1,
    imagePosition: "left",
    buttonTitle: "Start your instructor journey",

  },
  {
    id: 2,
    title: "Transform your life through education",
    textblock:
      "Learners around the world are launching new careers, advancing in their fields, and enriching their lives.",
    img: blockImg2,
    imagePosition: "right",
    buttonTitle: "Checkout courses",
  },
];

export function Block() {
  return (
    <>
      {blocks.map((block) => (
        <div
          key={block.id}
          className={`${styles.root} ${
            block.imagePosition === "right" ? styles.reverse : ""
          }`}
          data-block-id={block.id}
        >
          <div className={styles.img}>
            <img src={block.img} alt={block.title} />
          </div>
          <div className={styles.conteyner}>
          <div className={styles.text}>
            <p className={styles.title}>{block.title}</p>
            <p className={styles.textblock}>{block.textblock}</p>
          </div>
            <Button title={block.buttonTitle} />
          </div>
        </div>
      ))}
    </>
  );
}
