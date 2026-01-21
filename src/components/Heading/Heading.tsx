import { Button } from "../Button/Button";
import styles from "./Heading.module.scss";

type HeadingParams = {
  title: string;
};

export function Heading({ title }: HeadingParams) {
  return (
    <div className={styles.root}>
      <div className="left">
        <p className={styles.title}>{title}</p>
      </div>
      <div className="right">
          <Button title="See all" />
      </div>
    </div>
  );
}
