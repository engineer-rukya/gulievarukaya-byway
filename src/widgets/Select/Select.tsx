import styles from "./Select.module.scss";
import { downChevron } from "@/assets";
import { Input } from "@/widgets/Input/Input";

type Option = {
    label: string;
    value: string;
};

type SelectProps = {
    value?: string;
    onChange?: (value: string) => void;
    options: Option[];
    placeholder?: string;
};

export function Select({
    value,
    onChange,
    options,
    placeholder = "Choose an option",
}: SelectProps) {
    return (
        <Input
            className={styles.wrapper}
            rightSlot={
                <img
                    src={downChevron}
                    alt="open"
                    className={styles.icon}
                />
            }
        >
            <select
                className={styles.select}
                value={value ?? ""}
                onChange={(e) => onChange?.(e.target.value)}
                aria-label={placeholder}
            >
                <option value="" disabled hidden>
                    {placeholder}
                </option>

                {
                    options.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                            {opt.label}
                        </option>
                    )
                    )}
            </select>
        </Input>
    );
}