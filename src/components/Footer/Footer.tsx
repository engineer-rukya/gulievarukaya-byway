import styles from './Footer.module.scss';

import logoImg from '../../assets/icon/header-group.svg';
import bywayImg from '../../assets/icon/Byway.svg';

type FooterLink = {
  id: number;
  label: string;
  href: string;
};

type FooterBlock = {
  id: number;
  title: string;
  links?: FooterLink[];
  content?: string[];
};

const footerBlocks: FooterBlock[] = [
  {
    id: 1,
    title: '',
    content: [
      'Empowering learners through accessible and engaging online education.',
      'Byway is an online learning platform dedicated to providing high-',
      'quality, flexible, and affordable educational experiences.',
    ],
  },
  {
    id: 2,
    title: 'Get Help',
    links: [
      { id: 1, label: 'Contact Us', href: '#' },
      { id: 2, label: 'Latest Articles', href: '#' },
      { id: 3, label: 'FAQ', href: '#' },
    ],
  },
  {
    id: 3,
    title: 'Programs',
    links: [
      { id: 1, label: 'Art & Design', href: '#' },
      { id: 2, label: 'Business', href: '#' },
      { id: 3, label: 'IT & Software', href: '#' },
      { id: 4, label: 'Languages', href: '#' },
      { id: 5, label: 'Programming', href: '#' },
    ],
  },
  {
    id: 4,
    title: 'Contact Us',
    content: [
      'Address: Saint-Petersburg, Kronverkskaya st., building 7',
      'Tel: 8(800) 555-35-35',
      'Mail: bywayedu@webkul.in',
    ],
  },
];

export function Footer() {
  return (
    <footer className={styles.root}>
      {footerBlocks.map(block => (
        <div key={block.id} className={styles.block} data-block-id={block.id}>
          {block.id === 1 && (
            <div className={styles.image}>
              <img src={logoImg} alt="Logo" />
              <img src={bywayImg} alt="Byway" />
            </div>
          )}

          {block.title && <p className={styles.text}>{block.title}</p>}

          {block.links && (
            <ul>
              {block.links.map(link => (
                <li key={link.id}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          )}

          {block.content && (
            <ul>
              {block.content.map((item, index) => (
                <li key={index}>
                  <p>{item}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </footer>
  );
}



// import styles from './Footer.module.scss'
// import headerGroupIconsc from '../../assets/icon/header-group.svg'
// import byway from '../../assets/icon/Byway.svg'


// export const Footer = () => {
//     return (
//         <footer className={styles.root}>
//             <div className={styles.blokc1}>
//                 <div className={styles.image}>
//                     <img src={headerGroupIconsc} alt="" />
//                     <img src={byway} alt="" />
//                 </div>
//                 <p>Empowering learners through accessible and engaging online education.<br />
//                     Byway is an online learning platform dedicated to providing high-<br />
//                     quality, flexible, and affordable educational experiences. </p>
//             </div>
//             <div className={styles.blokc2}>
//                 <p className={styles.text}> Get Help</p>
//                 <ul>
//                     <li><a href='#'>Contact Us</a></li>
//                     <li><a href="#">Latest Articles</a></li>
//                     <li><a href='#'>FAQ</a></li>
//                 </ul>
//             </div>
//             <div className={styles.blokc3}>
//                 <ul>
//                     <p className={styles.text}>Programs</p>
//                     <li><a href="#">Art & Design</a></li>
//                     <li><a href="#">Business</a></li>
//                     <li><a href="#">IT & Software</a></li>
//                     <li><a href="#">Languages</a></li>
//                     <li><a href="#">Programming</a></li>
//                 </ul>
//             </div>
//             <div className={styles.blokc4}>
//                 <ul>
//                     <p className={styles.text}>Contact Us</p>
//                     <li><p>Address: Saint-Petersburg, Kronverkskaya st., building 7</p></li>
//                     <li><p>Tel: 8(800) 555-35-35</p></li>
//                     <li><p>Mail: bywayedu@webkul.in</p></li>
//                 </ul>
//             </div>
//         </footer>
//     )
// }

