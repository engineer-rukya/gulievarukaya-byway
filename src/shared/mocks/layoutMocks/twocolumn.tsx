import type { TwoColumnCardProps } from "@/entities/layoutComponentsEnities/TwoColumnCard/TwoColumnCard";

export const mockTwoColumnCards: TwoColumnCardProps[] = [
  {
    id: 1,
    title: "Это - шаблон секции из двух колонок",
    text:
      "Колонки просто занимают всё свободное пространство и делят пополам",
    columnPosition: "left",
  },
  {
    id: 2,
    title: "Колонка обычно состоит из заголовка",
    text:
      "И последующего текста.",
    columnPosition: "right",
  },
] as const;