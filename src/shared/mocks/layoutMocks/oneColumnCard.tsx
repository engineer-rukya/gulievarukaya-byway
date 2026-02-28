import type { OneColumnCardProps } from "@/entities/layoutComponentsEnities/OneColumnCard/OneColumnCard";

export const mockOneColumnCard: OneColumnCardProps[] = [
    {
        id: 1,
        title: "Это - шаблон секции из одной колонки",
        text:
            "Аналогично, заголовок второго уровня и контент",
    },

] as const;