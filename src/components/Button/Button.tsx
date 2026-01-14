import React from "react";
import styles from "./Button.module.scss";
import buttonIcon from "../../assets/icon/chevron-right.svg";

type ButtonProps = {
  title: string;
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
      {title}
      <img src={buttonIcon} alt="" />
    </button>
  );
}
