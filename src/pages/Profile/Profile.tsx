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
import { updateUserProfile } from "@/shared/api/profileApi";
import { fetchUsers } from "@/entities/UserCard/model/UserThunk";
import { useAppDispatch } from "@/shared/hooks/hooks";


export function Profile() {
    const users = useAppSelector((state) => state.users.data);
    const authUser = useAppSelector((state) => state.auth.user);
    const dispatch = useAppDispatch();
    const [language, setLanguage] = useState("");
    const [name, setName] = useState("");
    const [profession, setProfession] = useState("");
    const [links, setLinks] = useState("");
    const [discription, setDiscription] = useState("");
    const [status, setStatus] =
        useState<"idle" | "loading" | "success" | "error">("idle");
    const [error, setError] = useState<string | null>(null);
    const uid = authUser?.uid ?? "";
    const profileUser = users?.find(u => u.uid === uid);


    useEffect(() => {
        if (!profileUser) return;
        setName(profileUser.name ?? "");
        setProfession(profileUser.profession ?? "");
        setLanguage(profileUser.language ?? "ru");
        setDiscription(profileUser.description ?? "");
        setLinks(profileUser.links ?? "");
    }, [profileUser]);
    if (!authUser) {
        return <div>Не авторизован</div>;
    }
    if (!profileUser) {
        return <div>Загрузка профиля...</div>;
    }

    const handleSave = async () => {
        setStatus("loading");
        setError(null);

        try {
            await updateUserProfile(uid, {
                name,
                profession,
                description: discription,
                language,
                links
            });

            await dispatch(fetchUsers());

            setStatus("success");

            setTimeout(() => {
                setStatus("idle");
            }, 1500);

        } catch (e) {
            setStatus("error");
            setError("Не удалось сохранить профиль");
        }
    };

    return (
        <>
            <Header />
            <main className={styles.main}>
                <div className={styles.titleBlock}>
                    <h1 className={styles.title}>My Profile</h1>
                </div>
                <div className={styles.profilePage}>
                    <div className={styles.userCard}>

                        <UserCard uid={profileUser.uid} />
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
                            onClick={handleSave}
                            className={styles.button}
                            label={
                                status === "loading"
                                    ? "Saving..."
                                    : status === "success"
                                        ? "Saved"
                                        : "Save changes"
                            }
                            disabled={status === "loading"}
                        />
                    </div>
                </div>

            </main>
            <Footer />
        </>
    );
}
export default Profile