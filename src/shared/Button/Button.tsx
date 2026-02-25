import styles from "./Button.module.scss";
import { chevronRightIcon } from "@/assets"

export interface ButtonProps {
  label?: string;
  onClick?: React.ButtonHTMLAttributes<HTMLButtonElement>["onClick"];
  onBlur?: React.ButtonHTMLAttributes<HTMLButtonElement>["onBlur"];
  style?: React.ButtonHTMLAttributes<HTMLButtonElement>["style"];
  type?: React.ButtonHTMLAttributes<HTMLButtonElement>["type"];
  disabled?: boolean;
  className?: string;
};

export function Button({
  label = "",
  onClick,
  onBlur,
  style,
  type = "button",
  disabled = false,
  className,
}: ButtonProps) {
  return (
    <button
      className={`${styles.button} ${className ?? ""}`}
      onClick={onClick}
      onBlur={onBlur}
      style={style}
      type={type}
      disabled={disabled}
    >
      <p className={styles.label}>{label}</p>
      <img className={styles.icon} src={chevronRightIcon} alt="" /></button>
  );
}
