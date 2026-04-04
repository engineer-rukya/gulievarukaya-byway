import styles from "./SidebarLayout.module.scss";

type Props = {
  sidebar?: React.ReactNode;
  children: React.ReactNode;
};

export function CoursesLayout({ sidebar, children }: Props) {
  return (
    <div className={styles.top}>
      {sidebar && (
        <aside className={styles.sidebar}>
          {sidebar}
        </aside>
      )}
        {children}
    </div>
  );
}