import { OneColumnCard } from "@/entities/layoutComponentsEnities/OneColumnCard/OneColumnCard";
import styles from "./SectionOneColumn.module.scss";
import { mockOneColumnCard } from "@/shared/mocks/layoutMocks/oneColumnCard";


export interface SectionOneColumnProps {
    cards?: typeof mockOneColumnCard;
}

export function SectionOneColumnCard({ cards }: SectionOneColumnProps) {
    const cardsToRender = cards ?? mockOneColumnCard;

    return (
        <section className={styles.section}>
            {cardsToRender.map((card) => (
                <OneColumnCard key={card.id} {...card} />
            ))}
        </section>
    );
}
