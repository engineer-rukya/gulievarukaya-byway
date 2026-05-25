import styles from "./SectionTopCategory.module.scss"
import { CategoryCard } from "@/entities"
import { ButtonDefualt } from "@/shared";
import { useAppSelector } from "@/shared/hooks/hooks";

export function SectionTopCategory() {
  const { data: categories, loading, error } = useAppSelector(
    (state) => state.categories
  );

  if (loading) return <div><p>Loading...</p></div>;

  if (error) return <div><p>Error: {error}</p></div>;

  if (!categories || categories.length === 0) {
    return <div><p>Нет категорий</p></div>;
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
