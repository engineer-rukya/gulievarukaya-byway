import styles from './Footer.module.scss'
import headerGroupIconsc from '../../assets/header-group.svg'
import byway from '../../assets/Byway.svg'





export const Footer = () => {
    return (
        // второй вариант с login без аватара
        <footer className={styles.root}>
            <div className={styles.blokc1}>
                <div className={styles.image}>
                    <img src={headerGroupIconsc} alt="" />
                    <img src={byway} alt="" />
                    </div>
                <p>Empowering learners through accessible and engaging online education.<br />
                    Byway is an online learning platform dedicated to providing high-<br />
                    quality, flexible, and affordable educational experiences. </p>
            </div>
            <div className={styles.blokc2}>
                <p className={styles.text}> Get Help</p>
                <ul>
               <li><a href='#'>Contact Us</a></li> 
                <li><a href="#">Latest Articles</a></li>
                <li><a href='#'>FAQ</a></li>
                </ul>
             </div>
            <div className={styles.blokc3}>
                <ul>
                <p className={styles.text}>Programs</p>
                <li><a href="#">Art & Design</a></li>
                <li><a href="#">Business</a></li>
                <li><a href="#">IT & Software</a></li>
                <li><a href="#">Languages</a></li>
                <li><a href="#">Programming</a></li>
                </ul>
            </div>
            <div className={styles.blokc4}>
                <ul>
                <p className={styles.text}>Contact Us</p>
                <li><p>Address: Saint-Petersburg, Kronverkskaya st., building 7</p></li>
                <li><p>Tel: 8(800) 555-35-35</p></li>
                <li><p>Mail: bywayedu@webkul.in</p></li>
                </ul>
                </div>
        </footer>
    )
}
export default Footer
