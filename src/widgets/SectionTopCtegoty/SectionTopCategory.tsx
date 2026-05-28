import styles from "./SectionTopCategory.module.scss"
import { CategoryCard } from "@/entities"
import { ButtonDefualt, useAppSelector } from "@/shared";

export function SectionTopCategory() {
  const { data: categories, loading, error } = useAppSelector(
    (state) => state.categories
  );

  if (loading) return <p>Loading...</p>;

  if (error) return <p>Error: {error}</p>;

  if (!categories || categories.length === 0) {
    return <p>Нет категорий</p>;
  }
  return (
    <section className={styles.categorySection}>
      <div className={styles.titleBlock}>
        <h2 className={styles.label}>Top Categories</h2>
        <ButtonDefualt herf="#" label="See all" onClick={() => console.log("See all categories clicked")} />
      </div>
      <div className={styles.categoryCadrs}>
        {categories.map((catgory) => (
          <CategoryCard
            key={catgory.id}
            id={catgory.id}
          />
        ))}
      </div>
    </section>
  )
};
