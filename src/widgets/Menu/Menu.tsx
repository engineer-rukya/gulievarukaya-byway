import styles from "./Menu.module.scss";
import { downChevron } from "@/assets"

export const Menu = () => {
    return (
        <nav >
            <ul className={styles.menu}>
                <li className={styles.slot}>
                    <span>Sort by</span>
                    <button>
                        <img src={downChevron} alt="arrow" />
                    </button>
                </li>
                <li className={styles.slot}>
                    <span>Rating</span>
                    <button>
                        <img src={downChevron} alt="arrow" />
                    </button>
                </li>
                <li className={styles.slot}>
                    <span>Price</span>
                    <button>
                        <img src={downChevron} alt="arrow" />
                    </button>
                </li>
                <li className={styles.slot}>
                    <span>Category</span>
                    <button>
                        <img src={downChevron} alt="arrow" />
                    </button>
                </li>
            </ul>
        </nav>
    )
}
export default Menu