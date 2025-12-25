import styles from './Header.module.scss';

import iconsImg from '../../assets/icon/icons.svg';
import logoImg from '../../assets/icon/header-group.svg';
import searchIcon from '../../assets/icon/Vector.svg';

type NavAction = {
  id: number;
  label: string;
  className: string;
};

type HeaderIcon = {
  id: number;
  src: string;
  alt: string;
};

const navActions: NavAction[] = [
  { id: 1, label: 'Login in', className: 'login' },
  { id: 2, label: 'Sign in', className: 'sign' },
];

const headerIcons: HeaderIcon[] = [
  { id: 1, src: iconsImg, alt: 'icons' },
];

export function Header() {
  return (
    <header className={styles.root}>
      <div className={styles.left}>
        <div className={styles.logo}>
          <img src={logoImg} alt="Logo" />
        </div>

        <div className={styles.search}>
          <span>Search...</span>
          <img src={searchIcon} alt="Search icon" />
        </div>
      </div>

      <div className={styles.right}>
        {headerIcons.map(icon => (
          <img
            key={icon.id}
            src={icon.src}
            alt={icon.alt}
            data-icon-id={icon.id}
          />
        ))}

        {navActions.map(action => (
          <div
            key={action.id}
            className={styles[action.className]}
            data-action-id={action.id}
          >
            {action.label}
          </div>
        ))}
      </div>
    </header>
  );
}
