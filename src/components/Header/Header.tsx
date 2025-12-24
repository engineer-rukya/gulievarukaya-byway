import styles from './Header.module.scss'
import iconIconsc from '../../assets/icon/icons.svg'
import headerGroupIconsc from '../../assets/icon/header-group.svg'
import vectorIconsc from '../../assets/icon/Vector.svg'


export const Header = () => {
  return (
    <header className={styles.root}>
      <div className={styles.left}>
        <div className={styles.logo}><img src={headerGroupIconsc} alt="TODO" /></div>
        <div className={styles.search}>Search...<img src={vectorIconsc} alt="TODO" /></div>
      </div>
      <div className={styles.right}>
        <img src={iconIconsc} alt="TODO" />
        <div className={styles.login}>Login in</div>
        <div className={styles.sign}>Sign in</div>
      </div>
    </header>
  )
}
