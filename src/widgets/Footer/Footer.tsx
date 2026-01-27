import styles from "./Footer.module.scss";
import { bywayIcon, headerGroupIcon } from "@/assets"

export const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={styles.footerBlocks}>
                <div className={styles.image}>
                    <img src={headerGroupIcon} alt="" />
                    <img src={bywayIcon} alt="" />
                </div>
                <p className={styles.text}>Empowering learners through accessible and engaging online education.<br />
                    Byway is an online learning platform dedicated to providing high-<br />
                    quality, flexible, and affordable educational experiences. </p>
            </div>
            <div className={styles.contentBlock}>
                <p className={styles.title}> Get Help</p>
                <ul>
                    <li><a className={styles.links} href='#'>Contact Us</a></li>
                    <li><a className={styles.links} href="#">Latest Articles</a></li>
                    <li><a className={styles.links} href='#'>FAQ</a></li>
                </ul>
            </div>
            <div className={styles.contentBlock}>
                <ul>
                    <p className={styles.title}>Programs</p>
                    <li><a className={styles.links} href="#">Art & Design</a></li>
                    <li><a className={styles.links} href="#">Business</a></li>
                    <li><a className={styles.links} href="#">IT & Software</a></li>
                    <li><a className={styles.links} href="#">Languages</a></li>
                    <li><a className={styles.links} href="#">Programming</a></li>
                </ul>
            </div>
            <div className={styles.contentBlock}>
                <ul>
                    <p className={styles.title}>Contact Us</p>
                    <li><a className={styles.links}>Address: Saint-Petersburg, Kronverkskaya st., building 7</a></li>
                    <li><a className={styles.links}>Tel: 8(800) 555-35-35</a></li>
                    <li><a className={styles.links}>Mail: bywayedu@webkul.in</a></li>
                </ul>
            </div>
        </footer>
    )
}
export default Footer
