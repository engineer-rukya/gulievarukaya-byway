import { MoveCardsCard } from "@/entities";
import styles from "./SectionMoveCards.module.scss";
import { mockMoveCards } from "@/shared/mocks/layoutMocks/moveCards";


export interface MoveCardsProps {
  cards?: typeof mockMoveCards;
}

export function SectionMoveCards({ cards }: MoveCardsProps) {
  const cardsToRender = cards ?? mockMoveCards;

  return (
    <section className={styles.section}>
      <div className={styles.heading}>
        <h2 className={styles.title}>Эта секция переносит карточки</h2>
      </div>
      <div className={styles.content}>
        {cardsToRender.map((card) => (
          <MoveCardsCard key={card.id} {...card} />

        ))}
      </div>
    </section>
  );
}
