import styles from './Block.module.scss';
import { Button } from '../Button/Button';
import blockImg1 from '../../assets/img/photo.png';
import blockImg2 from '../../assets/img/man.png';


type BlockData = {
  id: number;
  title: string;
  textblock: string;
  img: string;
  imagePosition?: 'left' | 'right';
};

const blocks: BlockData[] = [
  {
    id: 1,
    title: 'Become an instructor',
    textblock:
      'Share your knowledge, grow your audience and earn money by creating online courses.',
    img: blockImg1,
    imagePosition: 'left',
  },
  {
    id: 2,
    title: 'Transform your life through education',
    textblock:
      'ILearners around the world are launching new careers, advancing in their fields, and enriching their lives.',
    img: blockImg2,
    imagePosition: 'right',
  },
];

export function Block() {
  return (
    <>
      {blocks.map(block => (
        <div
          key={block.id}
          className={`${styles.root} ${
            block.imagePosition === 'right' ? styles.reverse : ''
          }`}
          data-block-id={block.id}
        >
          <div className={styles.img}>
            <img src={block.img} alt={block.title} />
          </div>

          <div className={styles.text}>
            <p className={styles.title}>{block.title}</p>
            <p className={styles.textblock}>{block.textblock}</p>
            <Button title="Start your instructor journey" />
          </div>
        </div>
      ))}
    </>
  );
}



// import styles from './Block.module.scss';
// import { Button } from '../Button/Button';

// import blockImg from '../../assets/img/photo.png';

// type BlockData = {
//   id: number;
//   title: string;
//   textblock: string;
//   img: string;
// };

// const blocks: BlockData[] = [
//   {
//     id: 1,
//     title: 'Become an instructor',
//     textblock:
//       'Instructors from around the world teach millions of students on Byway. We provide the tools and skills to teach what you love.',
//     img: blockImg,
//   },
// ];

// export function Block() {
//   return (
//     <>
//       {blocks.map(block => (
//         <div key={block.id} className={styles.root} data-block-id={block.id}>
//           <div className={styles.img}>
//             <img src={block.img} alt={block.title} />
//           </div>

//           <div className={styles.text}>
//             <p className={styles.title}>{block.title}</p>
//             <p className={styles.textblock}>{block.textblock}</p>
//             <Button title="Start your instructor journey" />
//           </div>
//         </div>
//       ))}
//     </>
//   );
// }
