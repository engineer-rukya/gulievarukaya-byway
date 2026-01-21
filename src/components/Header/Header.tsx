import styles from "./Header.module.scss";
import React, { useState } from "react";

import iconsImg from "../../assets/icon/icons.svg";
import logoImg from "../../assets/icon/header-group.svg";
import { Search } from "../Search/Search";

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

const navActions: NavParams[] = [
  { id: 1, label: "Log in", className: "login", href: "#" },
  { id: 2, label: "Sign in", className: "sign", href: "#" },
];

const headerIcons: HeaderIcon[] = [{ id: 1, src: iconsImg, alt: "icons" }];

export function Header() {
  const [searchText, setSearchText] = useState("");
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchText(e.target.value);
  };
  return (
    <header className={styles.root}>
      <div className={styles.left}>
        <div className={styles.logo}>
          <img src={logoImg} alt="Logo" />
        </div>
        <Search value={searchText} onChange={handleSearchChange} />
      </div>
      <div className={styles.right}>
        {headerIcons.map((icon) => (
          <img
            key={icon.id}
            src={icon.src}
            alt={icon.alt}
            data-icon-id={icon.id}
          />
        ))}

        {navActions.map((action) => (
          <div
            key={action.id}
            className={styles[action.className]}
            data-action-id={action.id}
          ><a className={styles.href} href={action.href}>
              {action.label}</a>
          </div>
        ))}
      </div>
    </header>
  );
}

