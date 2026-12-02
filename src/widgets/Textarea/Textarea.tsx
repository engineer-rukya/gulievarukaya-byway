import React from "react";
import styles from "./Textarea.module.scss";
import clsx from "clsx";

type Props = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
    children?: React.ReactNode;
};

export function Textarea({
    className,
    children,
    ...props
}: Props) {
    return (
        <div className={clsx(styles.textarea, className)}>
            {children ? (
                children
            ) : (
                <textarea
                    {...props}
                    className={styles.field}
                />
            )}
        </div>
    );
}