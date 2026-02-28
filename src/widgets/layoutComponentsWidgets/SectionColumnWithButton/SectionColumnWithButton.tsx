import { ColumnWithButtonCard } from "@/entities";
import styles from "./SectionColumnWithButton.module.scss";
import { mockColumnWithButtonCard } from "@/shared/mocks/layoutMocks/columnWithButton";
import { Button } from "@/shared/Button/Button";


export interface SectionColumnWithButtonProps {
    cards?: typeof mockColumnWithButtonCard;
}

export function SectionColumnWithButton({ cards }: SectionColumnWithButtonProps) {
    const cardsToRender = cards ?? mockColumnWithButtonCard;

    return (
        <section className={styles.section}>
            <div className={styles.content}>
                <h1 className={styles.heading}>Рядом с заголовком можно поставить кнопку</h1>
                <Button label="Кнопка" />
            </div>
            <div className={styles.cardContainer}>
                {cardsToRender.map((card) => (
                    <ColumnWithButtonCard key={card.id} {...card} />
                ))}
            </div>
        </section>
    );
}
