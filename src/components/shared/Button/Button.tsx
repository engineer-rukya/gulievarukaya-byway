import React from "react";
import styles from "./Button.module.scss";
import { chevronRightIcon } from "@/assets"



type ButtonProps = {
  onClick?: React.ButtonHTMLAttributes<HTMLButtonElement>["onClick"];
  title?: string;
  type?: React.ButtonHTMLAttributes<HTMLButtonElement>["type"];
  isDisabled?: boolean;
};

export function Button({
  onClick,
  title = "",
  type = "button",
  isDisabled = false,
}: ButtonProps) {
  return (
    <button
      className={styles.button}
      onClick={onClick}
      type={type}
      disabled={isDisabled}
    >
      <p className={styles.title}>{title}</p>
      <img className={styles.icon} src={chevronRightIcon} alt="" /></button>
  );
}
