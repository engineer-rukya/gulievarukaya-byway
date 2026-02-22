import styles from "./Search.module.scss";
import { searchIcon } from "@/assets"

type SerchParams = {
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  leftIcon?: string;
  rightIcon?: string;
};

export function Search({
  placeholder = "Search...",
  value,
  onChange,
  leftIcon,
  rightIcon = searchIcon,
}: SerchParams) {
  return (
    <label 
    className={styles.search}>
      {leftIcon &&(
      <img 
      className={styles.icon}
       src={leftIcon} 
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

