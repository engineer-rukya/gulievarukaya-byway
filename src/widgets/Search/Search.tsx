import React from "react";
import styles from "./Search.module.scss";
import { searchIcon } from "@/assets";

export interface SearchProps extends React.InputHTMLAttributes<HTMLInputElement> {
  leftIcon?: string;
  rightIcon?: string;
}

export const Search: React.FC<SearchProps> = ({ leftIcon, rightIcon = searchIcon, className, ...rest }) => (
  <label className={`${styles.search} ${className ?? ""}`}>
    {leftIcon && <img className={styles.icon} src={searchIcon} alt="Left icon" />}
    <input className={styles.searchInput} {...rest} />
    {rightIcon && <img className={styles.icon} src={searchIcon} alt="Search icon" />}
  </label>
);