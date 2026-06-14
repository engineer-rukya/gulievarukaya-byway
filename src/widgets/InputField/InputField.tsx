import React from "react";
import styles from "./InputField.module.scss";

type InputFieldProps = {
  label?: string;
  id?: string;
  className?: string;
  inputClassName?: string;
} & React.InputHTMLAttributes<HTMLInputElement>;

export const InputField: React.FC<InputFieldProps> = ({
  label,
  id,
  className,
  inputClassName,
  ...props
}) => {
  return (
    <div className={`${styles.form} ${className ?? ""}`}>
      {label && (
        <label className={styles.textLabel} htmlFor={id}>
          {label}
        </label>
      )}

      <input
        id={id}
        className={`${styles.textInput} ${inputClassName ?? ""}`}
        {...props}
      />
    </div>
  );
};