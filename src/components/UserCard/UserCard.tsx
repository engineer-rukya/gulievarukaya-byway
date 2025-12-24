import styles from './UserCard.module.scss';

type User = {
  avatarUrl: string;
  name: string;
  title: string;
};

export function UserCard({ avatarUrl, name, title }: User) {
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

