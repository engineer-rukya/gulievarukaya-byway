import React from "react";
import styles from "./Button.module.scss";
import buttonIcon from "../../assets/icon/chevron-right.svg";

type ButtonProps = {
  title?: string | undefined;
  onClick?: React.ButtonHTMLAttributes<HTMLButtonElement>["onClick"];
  type?: React.ButtonHTMLAttributes<HTMLButtonElement>["type"];
  disabled?: boolean;
};

export function Button({
  title,
  onClick,
  type = "button",
  disabled,
}: ButtonProps) {
  return (
    <button
      className={styles.button}
      onClick={onClick}
      type={type}
      disabled={disabled}
    >
      <div className={styles.title}>{title}</div>
      <img className={styles.icon} src={buttonIcon} alt="" /></button>
  );
}
