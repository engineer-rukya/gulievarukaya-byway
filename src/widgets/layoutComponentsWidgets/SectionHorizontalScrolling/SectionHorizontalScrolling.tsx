import { HorizontalScrollingCard } from "@/entities";
import styles from "./SectionHorizontalScrolling.module.scss";
import { mockHorizontalScrollingCard } from "@/shared/mocks/layoutMocks/horizontalScrolling";


export interface HorizontalScrollingCardProps {
  cards?: typeof mockHorizontalScrollingCard;
}

export function SectionHorizontalScrolling({ cards }: HorizontalScrollingCardProps) {
  const cardsToRender = cards ?? mockHorizontalScrollingCard;

  return (
    <section className={styles.section}>
      <div className={styles.heading}>
        <h2 className={styles.title}>Эта секция скроллится горизонтально</h2>
      </div>
      <div className={styles.content}>
        {cardsToRender.map((card) => (
          <HorizontalScrollingCard key={card.id} {...card} />
        ))}
      </div>
    </section>
  );
}
