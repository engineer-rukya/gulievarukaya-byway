import styles from "./CategorySection.module.scss"
import { TitleBlock, CategoryCard } from "@/entities"
import { categoryImgUrl } from "@/assets";

export const catgoryDate = [
  {
    id: 1,
    title: "Astrology",
    count: "11",
    categoryImgUrl: categoryImgUrl,
  },
  {
    id: 2,
    title: "Development",
    count: "12",
    categoryImgUrl: categoryImgUrl,
  },
  {
    id: 3,
    title: "Marketing",
    count: "12",
    categoryImgUrl: categoryImgUrl,
  },
  {
    id: 4,
    title: "Physics",
    count: "14",
    categoryImgUrl: categoryImgUrl,
  },
];

export function CtegotySection() {
  return (
    <section className={styles.categorySection}>
      <TitleBlock title="Top Category" />
      <div className={styles.categoryBlock}>
        {catgoryDate.map((catgory) => (
          <CategoryCard
            categoryImgUrl={catgory.categoryImgUrl}
            title={catgory.title}
            count={catgory.count}
            key={catgory.id}
          />
        ))}
      </div>
    </section>
  )
};
