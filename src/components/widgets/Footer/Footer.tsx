import styles from "./Footer.module.scss";
import { headerGroupIcon, bywayIcon } from "@/assets";

type FooterLink = {
  id: number;
  label: string;
  href: string;
};

type FooterBlock =
  | {
      id: number;
      type: "logo";
      content: string[];
    }
  | {
      id: number;
      type: "links";
      title: string;
      links: FooterLink[];
    };

const footerBlocks: FooterBlock[] = [
  {
    id: 1,
    type: "logo",
    content: [
      "Empowering learners through accessible and engaging online education. Byway is an online learning platform dedicated to providing high-quality, flexible, and affordable educational experiences.",
    ],
  },
  {
    id: 2,
    type: "links",
    title: "Get Help",
    links: [
      { id: 1, label: "Contact Us", href: "#" },
      { id: 2, label: "Latest Articles", href: "#" },
      { id: 3, label: "FAQ", href: "#" },
    ],
  },
  {
    id: 3,
    type: "links",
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
    type: "links",
    title: "Contact Us",
    links: [
      {
        id: 1,
        label: "Address: Saint-Petersburg, Kronverkskaya st., building 7",
        href: "#",
      },
      { id: 2, label: "Tel: 8(800) 555-35-35", href: "#" },
      { id: 3, label: "Mail: bywayedu@webkul.in", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className={styles.root}>
      {footerBlocks.map((block) => {
        switch (block.type) {
          case "logo":
            return (
              <div key={block.id} className={styles.block}>
                <div className={styles.image}>
                  <img src={headerGroupIcon} alt="Logo" />
                  <img src={bywayIcon} alt="Byway" />
                </div>

                <ul>
                  {block.content.map((text, index) => (
                    <li key={index}>
                      <p className={styles.content}>{text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            );

          case "links":
            return (
              <div key={block.id} className={styles.block}>
                <p className={styles.title}>{block.title}</p>

                <ul>
                  {block.links.map((link) => (
                    <li key={link.id}>
                      <a className={styles.links} href={link.href}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            );

          default:
            return null;
        }
      })}
    </footer>
  );
}
