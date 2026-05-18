import React from "react";
import styles from "./Button.module.scss";
import { chevronRightIcon } from "@/assets";
import { downChevron } from "@/assets";



export type ButtonPropsDefoult = {
  herf?: string;
  label?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;


export const ButtonDefualt: React.FC<ButtonPropsDefoult> = ({ label, herf, className, ...rest }) => (
  <a href={herf}><button className={`${styles.button} ${className ?? ""}`} {...rest}>
    <p className={styles.label}>{label}</p>
    <img className={styles.icon} src={chevronRightIcon} alt="" />
  </button></a>
);

export const ButtonDownChevron: React.FC<ButtonPropsDefoult> = ({ herf, className, ...rest }) => (
  <a href={herf}><button className={`${styles.buttonDownChevron} ${className ?? ""}`} {...rest}>
    <img src={downChevron} alt="arrow" />
  </button>
  </a>
);