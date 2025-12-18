import styles from './Categories.module.scss';

type Props = {
  img: string;
  href: string;
  title: string;
  kolvo: string
};

export function Categories({ img, href, title, kolvo }: Props) {
  return (
    <div className={styles.root}>
        <a href={href} target="_blank">
            <img  src={img} alt="logo" />
        </a>
      <div className={styles.text}>
      <p className={styles.title}>{title}</p>
     <p className={styles.kolvo}>{kolvo}</p>
     </div>
    </div>
  );

}




