import { Button } from "../../entities/Button/Button";
import styles from "./Heading.module.scss";

type HeadingParams = {
  title: string;
};

export function Heading({ title }: HeadingParams) {
  return (
    <section className={styles.root}>
      <div className={styles.left}>
        <p className={styles.title}>{title}</p>
      </div>
      <div className={styles.right}>
        <Button title="See all" />
      </div>
    </section>
  );
}
