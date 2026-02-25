import styles from "./SectionTopCategory.module.scss"
import { CategoryCard } from "@/entities"
import { Button } from "@/shared";
import { useMockContext } from "@/context/hooks";


export function SectionTopCategory() {
  const {categories} = useMockContext();
  return (
    <section className={styles.categorySection}>
      <div className={styles.titleBlock}>
        <h2 className={styles.label}>Top Categories</h2>
        <Button label="See all" onClick={() => console.log("See all categories clicked")} />
      </div>
      <div className={styles.categoryCadrs}>
        {categories.map((catgory) => (
          <CategoryCard
            key={catgory.id}
            categoryImgUrl={catgory.categoryImgUrl}
            title={catgory.title}
            count={catgory.count}
          />
        ))}
      </div>
    </section>
  )
};
