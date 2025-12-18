import styles from './Block2.module.scss'
import {Button} from '../Button/Button'
type Props = {
  title: string;
  textblock:string;
  img:string
};



export function Block2({ title, textblock, img}: Props) {
  return (
    <div className={styles.root}>
      <div className={styles.text}>
        <p className={styles.title}>{title}</p>
        <p className={styles.textblock}>{textblock}</p>
      <Button title="Start your instructor journey" />
      </div>
          <div className={styles.img}><img src={img} />
    </div>
    </div>
  )
}
