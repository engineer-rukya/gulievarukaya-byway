import styles from "./Filter.module.scss";
import { ButtonDownChevron } from "@/shared";

type Props = {
    label: string;
    onClick?: () => void;
};

export function Filter({ label, onClick }: Props) {
    return (
        <li className={styles.slot}>
            <span className={styles.label}>{label}</span>
            <ButtonDownChevron
                herf="#"
                onClick={onClick}
            />
        </li>
    );
}