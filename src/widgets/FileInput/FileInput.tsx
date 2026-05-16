import React, { useRef, useState } from "react";
import { Input } from "@/widgets/Input/Input";
import { plusIcon, closeIcon } from "@/assets";
import styles from "./FileInput.module.scss"

type FileInputProps = {
    onFileSelect?: (file: File | null) => void;
};

export function FileInput({ onFileSelect }: FileInputProps) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [file, setFile] = useState<File | null>(null);

    const handleOpenDialog = () => {
        inputRef.current?.click();
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0] || null;
        setFile(selectedFile);
        onFileSelect?.(selectedFile);
    };

    const handleClear = () => {
        setFile(null);
        if (inputRef.current) {
            inputRef.current.value = "";
        }
        onFileSelect?.(null);
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        const droppedFile = e.dataTransfer.files?.[0] || null;
        setFile(droppedFile);
        onFileSelect?.(droppedFile);
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
    };

    return (
        <div
            className={styles.wrapper}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
        >
            <Input
                className={styles.input}
                readOnly
                value={file?.name ?? ""}
                placeholder="Выберите файл"
                rightSlot={
                    <>
                        {!file && (
                            <button className={styles.getFilButon} type="button" onClick={handleOpenDialog}>
                                <img src={plusIcon} alt="add file" />
                            </button>
                        )}

                        {file && (
                            <button className={styles.clearFileButon} type="button" onClick={handleClear}>
                                <img className={styles.icon} src={closeIcon} alt="clear file" />
                            </button>
                        )}
                    </>
                }
            />
            <input
                ref={inputRef}
                type="file"
                hidden
                onChange={handleChange}
            />
        </div>
    );
}
