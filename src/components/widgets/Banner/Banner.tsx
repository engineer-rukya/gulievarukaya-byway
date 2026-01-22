import styles from "./Banner.module.scss";
import { Button } from "../../entities/Button/Button";
import { studentsImg } from "@/assets"


type BannerImage = {
  id: number;
  src: string;
  className: string;
  alt: string;
};

type BannersParams = {
  title: string;
  text: string;
  images: BannerImage[];
};

const bannerParams: BannersParams = {
  title: "Unlock Your potential with Byway",
  text:
    "Welcome to Byway, where learning knows no bounds. We believe that education is the key to personal and professional growth, and we`re here to guide you on your journey to success.",
  images: [
    { id: 1, src: studentsImg, className: "students", alt: "student-avatar" },
  ],
};

export function Banner() {
  return (
    <section className={styles.root}>
      <div className={styles.block}>
        <div className={styles.textblock}>
          <p className={styles.title}>{bannerParams.title}</p>
          <p className={styles.text}>{bannerParams.text}</p>
        </div>
        <Button title="Start your instructor journey" />
      </div>

      <div className={styles.img}>
        {bannerParams.images.map((image) => (
          <div
            key={image.id}
            className={styles[image.className]}
            data-image-id={image.id}
          >
            <img src={image.src} alt={image.alt} />
          </div>
        ))}
      </div>
    </section>
  );
}
