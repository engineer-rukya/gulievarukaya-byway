import styles from "./Categories.module.scss";
import logo from "../../assets/icon/circle.svg";

type Category = {
  id: number;
  title: string;
  href: string;
  kolvo: string;
  imgUrl: string;
};

const categories: Category[] = [
  {
    id: 1,
    title: "Astrology",
    href: "#",
    kolvo: "11 Courses",
    imgUrl: logo,
  },
  {
    id: 2,
    title: "Development",
    href: "#",
    kolvo: "12 Courses",
    imgUrl: logo,
  },
  {
    id: 3,
    title: "Marketing",
    href: "#",
    kolvo: "12 Courses",
    imgUrl: logo,
  },
  {
    id: 4,
    title: "Physics",
    href: "#",
    kolvo: "14 Courses",
    imgUrl: logo,
  },
];

export function CategoriesList() {
  return (
    <div className={styles.categoriesList}>
      {categories.map((category) => (
        <div
          key={category.id}
          className={styles.root}
          data-category-id={category.id}
        >
          <a href={category.href} target="_blank" rel="noopener noreferrer">
            <img src={category.imgUrl} alt={`${category.title} logo`} />
          </a>
          <div className={styles.text}>
            <p className={styles.title}>{category.title}</p>
            <p className={styles.kolvo}>{category.kolvo}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
