import styles from './CartsApp.module.scss';

type Props = {
  avatarUrl: string;
  name: string;
  title: string;
};

export function CartsApp({ avatarUrl, name, title }: Props) {
  return (
    <div className={styles.root}>
      <img className={styles.img} src={avatarUrl} alt={`${name}'s avatar`} />
      <div className={styles.text}>
      <p className={styles.name}>{name}</p>
      <p className={styles.title}>{title}</p>
    </div>
    </div>
  );

}

