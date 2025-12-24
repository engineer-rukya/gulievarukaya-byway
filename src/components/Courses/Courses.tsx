import styles from './Courses.module.scss';

type Props = {
  avatarUrl: string;
  title: string;
  discription: string;
  price: string;
};

export function Courses({ avatarUrl, discription, title, price }: Props) {
  return (
    <div className={styles.root}>
      <img className={styles.img} src={avatarUrl} alt={`${discription}'s avatar`} />
      <div className={styles.text}>
        <p className={styles.discription}>{discription}</p>
        <p className={styles.title}>{title}</p>
        <p className={styles.price}>{price}</p>
      </div>
    </div>
  );

}
