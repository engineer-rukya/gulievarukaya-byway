import { Button } from "@/shared"
import styles from "./TitleBlock.module.scss";

type TitleBlockParams = {
  title: string;
};

export function TitleBlock({ title }: TitleBlockParams) {
  return (
    <section className={styles.titleBlock}>
      <div className={styles.left}>
        <p className={styles.title}>{title}</p>
      </div>
      <div className={styles.right}>
        <Button title="See all" />
      </div>
    </section>
  );
}
