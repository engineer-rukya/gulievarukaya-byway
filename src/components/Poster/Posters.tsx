import styles from "./Posters.module.scss";
import { Button } from "../Button/Button";
import img1 from "../../assets/img/img1.png";
import img2 from "../../assets/img/img2.png";
import img3 from "../../assets/img/img3.png";
import img4 from "../../assets/img/img4.png";
import img5 from "../../assets/img/img5.png";

type PosterImage = {
  id: number;
  src: string;
  className: string;
};

type PostersParams = {
  title: string;
  text: string;
  images: PosterImage[];
};

const postersParams: PostersParams = {
  title: "Unlock Your potential with Byway",
  text:
    "Welcome to Byway, where learning knows no bounds. We believe that education is the key to personal and professional growth, and we`re here to guide you on your journey to success.",
  images: [
    { id: 1, src: img1, className: "img1" },
    { id: 2, src: img2, className: "img2" },
    { id: 3, src: img3, className: "img3" },
    { id: 4, src: img4, className: "img4" },
    { id: 5, src: img5, className: "img5" },
  ],
};

export function Posters() {
  return (
    <div className={styles.root}>
      <div className={styles.block}>
        <div className={styles.textblock}>
          <p className={styles.title}>{postersParams.title}</p>
          <p className={styles.text}>{postersParams.text}</p>
        </div>
        <Button title="Start your instructor journey" />
      </div>

      <div className={styles.img}>
        {postersParams.images.map((image) => (
          <div
            key={image.id}
            className={styles[image.className]}
            data-image-id={image.id}
          >
            <img src={image.src} alt={`poster-${image.id}`} />
          </div>
        ))}
      </div>
    </div>
  );
}
