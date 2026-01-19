import styles from "./Search.module.scss";
import searchIcon from "../../assets/icon/search.svg";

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
    <div className={styles.search}>
      <input placeholder={placeholder} value={value} onChange={onChange} />
      <img className={styles.icon} src={searchIcon} alt="Search icon" />
    </div>
  );
}

