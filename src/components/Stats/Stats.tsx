import styles from './Stats.module.scss';

type Props = {
  title: string;
  kolvo: string
};

export function Stats({title, kolvo }: Props) {
  return (
    <div className={styles.root}>
        <p className={styles.kolvo}>{kolvo}</p>
      <p className={styles.title}>{title}</p>
    </div>
  );

}