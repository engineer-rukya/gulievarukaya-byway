import { useAppSelector } from "@/shared/hooks/hooks";
import styles from "./CategoryCard.module.scss";

export type CategoryProps = {
  id: string;
};

export function CategoryCard({ id }: CategoryProps) {
  const categories = useAppSelector((state) => state.categories.data);
  const category = categories.find(c => c.id === id);
  const loading = useAppSelector((state) => state.categories.loading);

  if (loading) {
    return (
      <article className={styles.categoryBlock}>
        <div className={styles.grayCircle}></div>
        <div className={styles.textBlock}>
          <p>Loading...</p>
        </div>
      </article>
    );
  }

  if (!category) return null;

  return (
    <article className={styles.categoryBlock}>
      <img src={category.categoryImgUrl} alt="Карточка Категории" />
      <div className={styles.textBlock}>
        <p className={styles.title}>{category.title}</p>
        <p className={styles.count}>Courses {category.count}</p>
      </div>
    </article>
  );
}

