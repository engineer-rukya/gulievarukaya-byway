import styles from "./SectionTopCategory.module.scss"
import { CategoryCard } from "@/entities"
import { ButtonDefualt } from "@/shared";
import { useAppSelector } from "@/shared/hooks/hooks";

export function SectionTopCategory() {
  const categories = useAppSelector((state) => state.categories.data);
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
