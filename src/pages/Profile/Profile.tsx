import styles from './Profile.module.scss';
import { NavMenu } from "@/widgets/NavMenu/NavMenu";
import { useAppSelector } from "@/shared/hooks/hooks";
import { useState, useEffect } from "react";
import { Input } from "@/widgets/Input/Input";
import { UserCard } from "@/entities/UserCard/ui/UserCard";
import { Select } from '@/widgets/Select/Select';
import { ButtonDefualt } from "@/shared";
import { Textarea } from "@/widgets/Textarea/Textarea";
import { Header, Footer } from '@/widgets';

export function Profile() {
    const users = useAppSelector((state) => state.users.data);
    const user = useAppSelector((state) => state.auth.user!);
    if (!user) {
        return <div>Не авторизован</div>;
    }
    const currentUser = users.find(u => u.uid === user.uid);
    const [language, setLanguage] = useState("");
    const [name, setName] = useState("");
    const [profession, setProfession] = useState("");
    const [links, setLinks] = useState("");
    const [discription, setDiscription] = useState("");

    useEffect(() => {
        if (!currentUser) return;
        setLanguage("ru");
        setName(currentUser.name ?? "");
        setProfession(currentUser.profession ?? "");
    }, [currentUser]);

    return (
        <>
            <Header />
        <main className={styles.main}>
            <div className={styles.titleBlock}>
                <h1 className={styles.title}>My Profile</h1>
            </div>
            <div className={styles.profilePage}>
                <div className={styles.userCard}>
                    <UserCard uid={user.uid} />
                    <NavMenu defaultActive={0}>
                        <NavMenu.List>
                            <NavMenu.Item index={0}>Profile</NavMenu.Item>
                            <NavMenu.Item index={1}>Courses</NavMenu.Item>
                            <NavMenu.Item index={2}>Purchases</NavMenu.Item>
                            <NavMenu.Item index={3}>Shopping cart</NavMenu.Item>
                            <NavMenu.Item index={4}>Wishlist</NavMenu.Item>
                            <NavMenu.Item index={5}>Log out</NavMenu.Item>
                        </NavMenu.List>
                    </NavMenu>
                </div>
                <div className={styles.editBlock}>
                    <label className={styles.label}>Name</label>
                    <Input
                        id="name"
                        placeholder='Ronald Richards'
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <label className={styles.label}>Headline</label>
                    <Input
                        id="profession"
                        placeholder='Web developer, UX/UI Designer, and Teacher'
                        value={profession}
                        onChange={(e) => setProfession(e.target.value)}
                    />

                    <Textarea
                        id="discription"
                        placeholder='Tell us about yourself'
                        value={discription}
                        onChange={(e) => setDiscription(e.target.value)}
                    />

                    <label className={styles.label}>Discription</label>


                    <Select
                        placeholder="Выбери язык"
                        value={language}
                        onChange={setLanguage}
                        options={[
                            { label: "Русский", value: "ru" },
                            { label: "English", value: "en" },
                        ]}
                    />

                    <label className={styles.label}>Links</label>
                    <Input
                        id="Links"
                        placeholder='twitter.com/johndoe'
                        value={links}
                        onChange={(e) => setLinks(e.target.value)}
                    />
                    <Input
                        id="Links"
                        placeholder='instagram.com/johndoe'
                        value={links}
                        onChange={(e) => setLinks(e.target.value)}
                    />
                    <Input
                        id="Links"
                        placeholder='byway.com'
                        value={links}
                        onChange={(e) => setLinks(e.target.value)}
                    />
                    <ButtonDefualt
                        onClick={() => { }}
                        className={styles.button}
                        label="Save changes"
                    />
                </div>
            </div>
            
        </main>
        <Footer />
        </>
    );
}
export default Profile