import styles from './Posters.module.scss'
import {Button} from '../Button/Button'
type Props = {
  title: string;
  textblock:string;
  img1:string
  img2:string
  img3:string
  img4:string

};



export function Posters({ title, textblock, img1, img2,img3, img4 }: Props) {
  return (
    <div className={styles.root}>
      <div className={styles.text}>
        <p className={styles.title}>{title}</p>
        <p className={styles.textblock}>{textblock}</p>
               <Button title="Start your instructor journey" />
      </div>
        <div className={styles.img}>
       <div>
       <div className={styles.img1}><img src={img1}/></div>
       <div className={styles.img2}><img src={img2} /></div>
       </div>
       <div>
       <div className={styles.img3}><img src={img3} /></div>
       <div className={styles.img4}><img src={img4} /></div>
       </div>
       </div>
    </div>
  );

}

// export { Img }

