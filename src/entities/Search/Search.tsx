import styles from "./Search.module.scss";
import { searchIcon } from "@/assets"

type SerchParams = {
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  icon?: string;
};

export function Search({
  placeholder = "Search...",
  value,
  onChange,
  icon,
}: SerchParams) {
  return (
    <label className={styles.search}>
      {icon &&(
      <img className={styles.icon}
       src={searchIcon} 
       alt="Search icon" />
      )}
      <input className={styles.searchLabel} placeholder={placeholder} value={value} onChange={onChange} />
      <img className={styles.icon} src={searchIcon} alt="Search icon" />
    </label >
  );
}

