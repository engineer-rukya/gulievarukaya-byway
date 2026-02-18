import styles from "./Button.module.scss";
import { chevronRightIcon } from "@/assets"

type ButtonProps = {
  onClick?: React.ButtonHTMLAttributes<HTMLButtonElement>["onClick"];
  label?: string;
  type?: React.ButtonHTMLAttributes<HTMLButtonElement>["type"];
  isDisabled?: boolean;
};

export function Button({
  onClick,
  label = "",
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
      <p className={styles.label}>{label}ыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыыы</p>
      <img className={styles.icon} src={chevronRightIcon} alt="" /></button>
  );
}
