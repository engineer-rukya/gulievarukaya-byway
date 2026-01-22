import styles from "./Categories.module.scss";
import { circleIcon } from "@/assets"
import { Heading } from "@/components";

type Category = {
  id: number;
  title: string;
  href: string;
  count: string;
  imgUrl: string;
};

const categories: Category[] = [
  {
    id: 1,
    title: "Astrology",
    href: "#",
    count: "11",
    imgUrl: circleIcon,
  },
  {
    id: 2,
    title: "Development",
    href: "#",
    count: "12",
    imgUrl: circleIcon,
  },
  {
    id: 3,
    title: "Marketing",
    href: "#",
    count: "12",
    imgUrl: circleIcon,
  },
  {
    id: 4,
    title: "Physics",
    href: "#",
    count: "14",
    imgUrl: circleIcon,
  },
];

export function CategoriesList() {
  return (
    <section className={styles.categoriesList}>
      <article className={styles.heading}>
        <Heading title="Top Courses" />
      </article >
      <div className={styles.cardsWrapper}>
        {categories.map((category) => (
          <article
            key={category.id}
            className={styles.root}
            data-category-id={category.id}
          >
            <a href={category.href} target="_blank" rel="noopener noreferrer">
              <img src={category.imgUrl} alt={`${category.title} logo`} />
            </a>
            <div className={styles.text}>
              <p className={styles.title}>{category.title}</p>
              <p className={styles.count}>Courses {category.count}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
