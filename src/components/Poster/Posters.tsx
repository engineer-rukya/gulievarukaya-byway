import styles from './Posters.module.scss'
import {Button} from '../Button/Button'
import img1 from '../../assets/img/img1.png';
import img2 from '../../assets/img/img2.png';
import img3 from '../../assets/img/img3.png';
import img4 from '../../assets/img/img4.png';

type PosterImage = {
  id: number;
  src: string;
  className: string;
};

type PostersData = {
  title: string;
  textblock: string;
  images: PosterImage[];
};

const postersData: PostersData = {
  title: 'Unlock Your potential with Byway',
  textblock: 'Welcome to Byway, where learning knows no bounds. We believe that education is the key to personal and professional growth, and we`re here to guide you on your journey to success.',
  images: [
    { id: 1, src: img1, className: 'img1' },
    { id: 2, src: img2, className: 'img2' },
    { id: 4, src: img3, className: 'img3' },
    { id: 3, src: img4, className: 'img4' },
  ],
};

export function Posters() {
  return (
    <div className={styles.root}>
      <div className={styles.text}>
        <p className={styles.title}>{postersData.title}</p>
        <p className={styles.textblock}>{postersData.textblock}</p>
        <Button title="Start your instructor journey" />
      </div>

      <div className={styles.img}>
        {postersData.images.map(image => (
          <div
            key={image.id}
            className={styles[image.className]}
            data-image-id={image.id}
          >
            <img src={image.src} alt={`poster-${image.id}`} />
          </div>
        ))}
      </div>
    </div>
  );
}

// type Props = {
//   title: string;
//   textblock:string;
//   img1:string
//   img2:string
//   img3:string
//   img4:string

// };



// export function Posters({ title, textblock, img1, img2,img3, img4 }: Props) {
//   return (
//     <div className={styles.root}>
//       <div className={styles.text}>
//         <p className={styles.title}>{title}</p>
//         <p className={styles.textblock}>{textblock}</p>
//                <Button title="Start your instructor journey" />
//       </div>
//         <div className={styles.img}>
//        <div>
//        <div className={styles.img1}><img src={img1}/></div>
//        <div className={styles.img2}><img src={img2} /></div>
//        </div>
//        <div>
//        <div className={styles.img3}><img src={img3} /></div>
//        <div className={styles.img4}><img src={img4} /></div>
//        </div>
//        </div>
//     </div>
//   );

// }
