import styles from "./Menu.module.scss";
import { downChevron } from "@/assets"

export function Menu() {
    return (
        <nav className={styles.menu} >
            <ul className={styles.list}>
                <li className={styles.slot}>
                    <span>Sort by</span>
                    <button className={styles.dawnChevron} >
                        <img src={downChevron} alt="arrow" />
                    </button>
                </li>
                <li className={styles.slot}>
                    <span>Rating</span>
                    <button className={styles.dawnChevron} >
                        <img src={downChevron} alt="arrow" />
                    </button>
                </li>
                <li className={styles.slot}>
                    <span>Price</span>
                    <button className={styles.dawnChevron} >
                        <img src={downChevron} alt="arrow" />
                    </button>
                </li>
                <li className={styles.slot}>
                    <span>Category</span>
                    <button className={styles.dawnChevron} >
                        <img src={downChevron} alt="arrow" />
                    </button>
                </li>
            </ul>
        </nav>
    )
}