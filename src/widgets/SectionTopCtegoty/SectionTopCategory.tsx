import styles from "./SectionTopCategory.module.scss"
import { CategoryCard } from "@/entities"
import { mockCatgory } from "@/shared/mocks/categories"
import { Button } from "@/shared";


export function SectionTopCategory() {
  return (
    <section className={styles.categorySection}>
      <div className={styles.titleBlock}>
        <h2 className={styles.label}>Top Categories</h2>
        <Button label="See all" />
      </div>
      <div className={styles.categoryCadrs}>
        {mockCatgory.map((catgory) => (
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
