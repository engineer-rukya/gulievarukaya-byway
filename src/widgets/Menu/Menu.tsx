import styles from "./Menu.module.scss";
import { Filter } from "@/widgets";

export function Menu() {
  return (
    <nav className={styles.menu}>
      <ul className={styles.list}>
        <Filter label="Sort by" onClick={() => console.log("Sort")} />
        <Filter label="Rating" onClick={() => console.log("Rating")} />
        <Filter label="Price" onClick={() => console.log("Price")} />
        <Filter label="Category" onClick={() => console.log("Category")} />
      </ul>
    </nav>
  )
}