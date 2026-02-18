import styles from "./Search.module.scss";
import { searchIcon } from "@/assets"

type SerchParams = {
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  leftIcobn?: string;
  rightIcon?: string;
};

export function Search({
  placeholder = "Search...",
  value,
  onChange,
  leftIcobn,
  rightIcon = searchIcon,
}: SerchParams) {
  return (
    <label 
    className={styles.search}>
      {leftIcobn &&(
      <img 
      className={styles.icon}
       src={leftIcobn} 
       alt="Left icon" />
      )}
      <input 
       className={styles.searchInput} 
       placeholder={placeholder} 
       value={value} 
       onChange={onChange}
        />
        {rightIcon && ( 
      <img className={styles.icon}
       src={rightIcon} 
       alt="Search icon" />
        )}
    </label >
  );
}

