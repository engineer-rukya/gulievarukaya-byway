import styles from "./CategoryCard.module.scss";


export type CategoryParams = {
  title: string;
  count: string;
  categoryImgUrl: string;
};


export function CategoryCard({ categoryImgUrl, title, count }: CategoryParams) {
  return (
    <article className={styles.categoryBlock}>
      <img src={categoryImgUrl} alt="Карточка Категории" />
      <div className={styles.textBlock}>
        <p className={styles.title}>{title}</p>
        <p className={styles.count}>Courses{count}</p>
      </div>
    </article>

  );
}
