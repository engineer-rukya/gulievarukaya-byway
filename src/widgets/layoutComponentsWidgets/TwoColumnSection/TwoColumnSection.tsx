import { TwoColumnCard } from "@/entities/";
import type { TwoColumnCardProps } from "@/entities/layoutComponentsEnities/TwoColumnCard/TwoColumnCard";
import styles from "./TwoColumnSection.module.scss";
import { mockTwoColumnCards } from "@/shared/mocks/layoutMocks/twocolumn";

export interface TwoColumnSectionProps {
  cards?: TwoColumnCardProps[];
}

export function TwoColumnSection({ cards }: TwoColumnSectionProps) {
  const cardsToRender = cards ?? mockTwoColumnCards;

  return (

    <section className={styles.section}>
      {cardsToRender.map((card) => (
        <TwoColumnCard key={card.id} {...card} />
      ))}
    </section>
  );
}