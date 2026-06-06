import React from "react";
import styles from "./Input.module.scss";
import clsx from "clsx";

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
    leftSlot?: React.ReactNode;
    rightSlot?: React.ReactNode;
    children?: React.ReactNode;
};

export function Input({
    leftSlot,
    rightSlot,
    className,
    children,
    ...props
}: Props) {
    return (
        <div className={clsx(styles.input, className)}>
            {leftSlot && <div className={styles.left}>{leftSlot}</div>}

            {children ? (
                children
            ) : (
                <input {...props} className={styles.placeholder} />
            )}

            {rightSlot && <div className={styles.right}>{rightSlot}</div>}
        </div>
    );
}