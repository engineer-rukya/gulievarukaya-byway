import styles from "./layoutComponents.module.scss";
import {
  Header,
  Footer,
  Heading,
  TwoColumnSection,
  ColumnsWithImageSection,
  SectionOneColumnCard,
  SectionHorizontalScrolling,
  SectionMoveCards,
  SectionColumnWithButton

} from "@/widgets"

function HomePage() {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <Heading />
        <TwoColumnSection />
        <ColumnsWithImageSection />
        <SectionOneColumnCard />
        <SectionHorizontalScrolling />
        <SectionMoveCards />
        <SectionColumnWithButton />
      </main>
      <Footer />
    </>
  );
}

export default HomePage;
