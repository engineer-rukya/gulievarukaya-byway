import type { HorizontalScrollingCardProps } from "@/entities/layoutComponentsEnities/HorizontalScrollingCard/HorizontalScrollingCard";

export const mockHorizontalScrollingCard: HorizontalScrollingCardProps[] = [
    {
        id: 1,
        title: "Пример карточки",
        text:
            "Это пример текста для первой карточки секции. Здесь можно описать преимущества или особенности.",
    },
    {
        id: 2,
        title: "Пример карточки",
        text:
            "Это пример текста для второй карточки секции. Здесь можно описать преимущества или особенности.",
    },
    {
        id: 3,
        title: "Пример карточки",
        text:
            "Это пример текста для третьей карточки секции. Здесь можно описать преимущества или особенности.",
    },
    {
        id: 4,
        title: "Пример карточки",
        text:
            "Это пример текста для четвертой карточки секции. Здесь можно описать преимущества или особенности.",
    },


] as const;