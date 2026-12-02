import React, { createContext, useContext, useState, type ReactNode } from "react";
import styles from "./NavMenu.module.scss";
import clsx from 'clsx';

type NavContext = {
    activeIndex: number;
    setActiveIndex: (indexNumber: number) => void;
};

interface ListProps {
    children: ReactNode;
}

interface ItemProps {
    index: number;
    children: ReactNode;
}

const NavMenuContext = createContext<NavContext | null>(null);

function useNav() {
    const ctx = useContext(NavMenuContext);
    if (!ctx) throw new Error("NavMenu must be used inside provider");
    return ctx;
}

type Props = {
    children: React.ReactNode;
    defaultActive?: number;
};

export function NavMenu({ children, defaultActive = 0 }: Props) {
    const [activeIndex, setActiveIndex] = useState(defaultActive);

    return (
        <NavMenuContext.Provider value={{ activeIndex, setActiveIndex }}>
            <div className={styles.wrapper}>{children}</div>
        </NavMenuContext.Provider>
    );
}

function List({ children }: ListProps) {
    return <div className={styles.list}>{children}</div>;
}

function Item({
    index,
    children,
}: ItemProps) {
    const { activeIndex, setActiveIndex } = useNav();
    const isActive = activeIndex === index;

    return (
        <button
            className={clsx(styles.item, isActive && styles.active)}
            onClick={() => setActiveIndex(index)}
        >
            {children}
        </button>
    );
}

NavMenu.List = List;
NavMenu.Item = Item;