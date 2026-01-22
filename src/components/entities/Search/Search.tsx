import styles from "./Search.module.scss";
import { searchIcon } from "@/assets"


type SerchParams = {
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export function Search({
  placeholder = "Search...",
  value,
  onChange,
}: SerchParams) {
  return (
    <label className={styles.search}>
      <input placeholder={placeholder} value={value} onChange={onChange} />
      <img className={styles.icon} src={searchIcon} alt="Search icon" />
    </label >
  );
}

