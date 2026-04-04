import styles from "./SectionHero.module.scss";
import { ButtonDefualt } from "@/shared";
import { studentsImg } from "@/assets"


type SectionHeroImage = {
  id: number;
  src: string;
  className: string;
  alt: string;
};

type SectionHeroParams = {
  title: string;
  text: string;
  images: SectionHeroImage[];
};

const sectionHeroParams: SectionHeroParams = {
  title: "Unlock Your potential with Byway",
  text:
    "Welcome to Byway, where learning knows no bounds. We believe that education is the key to personal and professional growth, and we`re here to guide you on your journey to success.",
  images: [
    { id: 1, src: studentsImg, className: "students", alt: "student-avatar" },
  ],
};

export function SectionHero() {
  return (
    <section className={styles.banner}>
      <div className={styles.left}>
        <div className={styles.textblock}>
          <p className={styles.title}>{sectionHeroParams.title}</p>
          <p className={styles.text}>{sectionHeroParams.text}</p>
        </div>
        <ButtonDefualt herf="#" label="Start your instructor journey" />
      </div>

      {sectionHeroParams.images.map((image) => (
        <div
          key={image.id}
          className={styles.right}
          data-image-id={image.id}
        >
          <img src={image.src} alt={image.alt} />
        </div>
      ))}
    </section>
  );
}
