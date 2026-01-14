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
    title: "Frontend",
    href: "#",
    kolvo: "12 курсов",
    imgUrl: logo,
  },
  {
    id: 2,
    title: "Backend",
    href: "#",
    kolvo: "8 курсов",
    imgUrl: logo,
  },
  {
    id: 3,
    title: "Design",
    href: "#",
    kolvo: "5 курсов",
    imgUrl: logo,
  },
  {
    id: 4,
    title: "Design",
    href: "#",
    kolvo: "5 курсов",
    imgUrl: logo,
  },
];

export function CategoriesList() {
  return (
    <div className={styles["categories-list"]}>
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
