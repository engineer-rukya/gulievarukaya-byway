import { useAppContext } from "@/context/hooks";
import styles from "./CategoryCard.module.scss";


export type CategoryProps = {
  id: number;
};

export function CategoryCard({ id }: CategoryProps) {
  const { categories } = useAppContext();

  const category = categories.find(c => c.id === id);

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
