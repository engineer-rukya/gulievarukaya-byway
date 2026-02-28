import { ColumnsWithImageCard } from "@/entities";
import { mockColumnsWithImageCards } from "@/shared/mocks/layoutMocks/columnsWithImage";

export function ColumnsWithImageSection() {
  return (
    <section>
      {mockColumnsWithImageCards.map((card) => (
        <ColumnsWithImageCard
          key={card.id}
          id={card.id}
          title={card.title}
          text={card.text}
          image={card.image}
        />
      ))}
    </section>
  );
}