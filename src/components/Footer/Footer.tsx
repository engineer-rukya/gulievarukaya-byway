import styles from "./Footer.module.scss";

import logoImg from "../../assets/icon/header-group.svg";
import bywayImg from "../../assets/icon/Byway.svg";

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
    title: "",
    content: [
      "Empowering learners through accessible and engaging online education. Byway is an online learning platform dedicated to providing high-quality, flexible, and affordable educational experiences."
    ],
  },
  {
    id: 2,
    title: "Get Help",
    links: [
      { id: 1, label: "Contact Us", href: "#" },
      { id: 2, label: "Latest Articles", href: "#" },
      { id: 3, label: "FAQ", href: "#" },
    ],
  },
  {
    id: 3,
    title: "Programs",
    links: [
      { id: 1, label: "Art & Design", href: "#" },
      { id: 2, label: "Business", href: "#" },
      { id: 3, label: "IT & Software", href: "#" },
      { id: 4, label: "Languages", href: "#" },
      { id: 5, label: "Programming", href: "#" },
    ],
  },
  {
    id: 4,
    title: "Contact Us",
    links: [
      { id: 1, label: "Address: Saint-Petersburg, Kronverkskaya st., building 7", href: "#" },
      { id: 2, label: "Tel: 8(800) 555-35-35", href: "#" },
      { id: 3, label: "Mail: bywayedu@webkul.in", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className={styles.root}>
      {footerBlocks.map((block) => (
        <div key={block.id} className={styles.block} data-block-id={block.id}>
          {block.id === 1 && (
            <div className={styles.image}>
              <img src={logoImg} alt="Logo" />
              <img src={bywayImg} alt="Byway" />
            </div>
          )}
            {block.title && <p className={styles.title}>{block.title}</p>}
            {block.links && (
              <ul>
                {block.links.map((link) => (
                  <li key={link.id}>
                    <a className={styles.links} href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            )}
          {block.content && (
            <ul>
              {block.content.map((item, index) => (
                <li key={index}>
                  <p className={styles.content}>{item}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </footer>
  );
}
