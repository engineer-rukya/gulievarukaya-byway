import styles from "./Header.module.scss";
import React, { useState } from "react";
import { Search } from "@/entities";
import { cartIcon, headerGroupIcon, avatarAuthUser, searchIcon } from "@/assets";

type NavParams = {
  id: number;
  label: string;
  className: string;
  href: string;
};

type HeaderIcon = {
  id: number;
  src: string;
  alt: string;
};

type HeaderProps = {
  avatarUrl?: string;
  isAuth?: boolean;
};

const navActions: NavParams[] = [
  { id: 1, label: "Log in", className: "loginButton", href: "/auth/login" },
  { id: 2, label: "Sign in", className: "signButton", href: "/auth/register" },
];

const headerIcons: HeaderIcon[] = [{ id: 1, src: cartIcon, alt: "icons" }];

export function Header({ isAuth = false, avatarUrl }: HeaderProps) {
  const [searchText, setSearchText] = useState("");
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchText(e.target.value);
  };
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <div className={styles.logo}>
          <a href="/">
            <img src={headerGroupIcon} alt="Logo" />
          </a>
        </div>
        <Search value={searchText} onChange={handleSearchChange} leftIcon={isAuth ? searchIcon : undefined} />
      </div>
      <div className={styles.right}>
        {headerIcons.map((icon) => (
          <img
            key={icon.id}
            src={icon.src}
            alt={icon.alt}
          />
        ))}
        {isAuth ? (
          <img
            src={avatarUrl || avatarAuthUser}
            alt="User Avatar"
            className={styles.avatar}
          />
        ) : (
          navActions.map((action) => (
            <nav
              key={action.id}
              className={styles[action.className]}
              data-action-id={action.id}
            >
              <a className={styles.links} href={action.href}>
                {action.label}
              </a>
            </nav>
          ))
        )}
      </div>
    </header>
  );
}
