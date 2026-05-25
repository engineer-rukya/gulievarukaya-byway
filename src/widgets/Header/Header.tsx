import styles from "./Header.module.scss";
import React, { useState } from "react";
import { Search } from "@/entities";
import { cartIcon, headerGroupIcon, avatarAuthUser, searchIcon } from "@/assets";
import { useAppSelector } from "@/shared/hooks/hooks";

type NavParam = {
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

const navActions: NavParam[] = [
  { id: 1, label: "Log in", className: "loginButton", href: "/auth/login" },
  { id: 2, label: "Sign in", className: "signButton", href: "/auth/register" },
];


const headerIcons: HeaderIcon[] = [{ id: 1, src: cartIcon, alt: "icons" }];

export function Header() {
  const user = useAppSelector((state) => state.auth.user);
  const isAuth = !!user;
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
          <a href="/profile">
            <img
              src={user?.avatarUrl || avatarAuthUser}
              alt="User Avatar"
              className={styles.avatar}
            />
          </a>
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
