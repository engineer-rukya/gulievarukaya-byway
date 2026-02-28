import type { ColumnsWithImageProps } from "@/entities/layoutComponentsEnities/ColumnsWithImageCard/ColumnsWithImageCard";
import { girl } from "@/assets"

export const mockColumnsWithImageCards: ColumnsWithImageProps[] = [
    {
        id: 1,
        title: "Но также колонкой может быть и фотография",
        text:
            "Как в примере справа",
        image: girl,
    },
];