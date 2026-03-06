import styles from "./SectionTopCategory.module.scss"
import { CategoryCard } from "@/entities"
import { Button } from "@/shared";
import { useAppContext } from "@/context/hooks";


export function SectionTopCategory() {
  const {categories} = useAppContext();
  return (
    <section className={styles.categorySection}>
      <div className={styles.titleBlock}>
        <h2 className={styles.label}>Top Categories</h2>мммммммммммммммммммммммммммммммммммммммммммммммммммммммммммммммммммммммммммммммммммммммммммммммммммммммммммммммм
        <Button label="See all" onClick={() => console.log("See all categories clicked")} />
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
