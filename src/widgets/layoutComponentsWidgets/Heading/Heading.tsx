import styles from "./Heading.module.scss";

export function Heading() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Это - заголовок первого уровня</h1>
      <h1 className={styles.title}>Да, по новым стандартам HTML семантики их может быть несколько на странице</h1>
    </div>
  );
}
