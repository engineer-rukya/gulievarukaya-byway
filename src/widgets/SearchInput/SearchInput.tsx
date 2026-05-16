import React from "react";
import { Input } from "@/widgets/Input/Input";
import { searchIconBlack } from "@/assets";
import styles from "./SearchInput.module.scss"

type SearchInputProps = Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "type"
> & {
    onSearchClick?: () => void;
    onClearClick?: () => void;
};

export function SearchInput({
    onSearchClick,
    onClearClick,
    onChange,
    placeholder = "Search",
    ...props
}: SearchInputProps) {
    return (
        <Input
            className={styles.search}
            {...props}
            type="text"
            placeholder={placeholder}
            onChange={onChange}
            leftSlot={null}

            rightSlot={
                <div className={styles.right}>
                    <button className={styles.searchButton} type="button" onClick={onSearchClick}>
                        <img className={styles.searchIcon} src={searchIconBlack} alt="search" />
                    </button>
                </div>
            }
        />
    );
}