import React from "react";
import styles from "./Button.module.scss";
import { chevronRightIcon } from "@/assets";

export type ButtonProps = {
  label: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export const Button: React.FC<ButtonProps> = ({ label, className, ...rest }) => (
  <button className={`${styles.button} ${className ?? ""}`} {...rest}>
    <p className={styles.label}>{label}</p>
    <img className={styles.icon} src={chevronRightIcon} alt="" />
  </button>
);