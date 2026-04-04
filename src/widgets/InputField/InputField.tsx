import React from "react";
import styles from "./InputField.module.scss";

type InputFieldProps = {
  label?: string;
  className?: string;
  inputClassName?: string;
} & React.InputHTMLAttributes<HTMLInputElement>;

export const InputField: React.FC<InputFieldProps> = ({
  label,
  className,
  inputClassName,
  ...props
}) => {
  return (
    <div className={`${styles.form} ${className ?? ""}`}>
      {label && <label className={styles.textLabel}>{label}</label>}
      <input
        className={`${styles.textInput} ${inputClassName ?? ""}`}
        {...props}
      />
    </div>
  );
};