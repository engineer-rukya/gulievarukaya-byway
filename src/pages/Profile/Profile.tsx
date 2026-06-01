import styles from './Profile.module.scss';
import { NavMenu, Input, Select, Textarea, Header, Footer } from "@/widgets";
import { useAppSelector, updateUserProfile, ButtonDefualt, useAppDispatch } from "@/shared";
import { useState, useMemo } from "react";
import { fetchUsers, UserCard } from "@/entities";

type FormState = {
    name: string;
    profession: string;
    language: string;
    description: string;
    links: string;
};


export function Profile() {
    const users = useAppSelector((state) => state.users.data);
    const authUser = useAppSelector((state) => state.auth.user);
    const dispatch = useAppDispatch();

    const uid = authUser?.uid ?? "";
    const profileUser = useMemo(
        () => users?.find((u) => u.uid === uid),
        [users, uid]
    );

    const [form, setForm] = useState<FormState>({
        name: "",
        profession: "",
        language: "ru",
        description: "",
        links: ""
    });


    const [status, setStatus] =
        useState<"idle" | "loading" | "success" | "error">("idle");
    const [error, setError] = useState<string | null>(null);
    const labelMap: Partial<Record<"idle" | "loading" | "success" | "error", string>> = {
        loading: "Saving...",
        success: "Saved"
    };
    const buttonLabel = labelMap[status] || "Save changes";

    if (profileUser && form.name === "") {
        setForm({
            name: profileUser.name ?? "",
            profession: profileUser.profession ?? "",
            language: profileUser.language ?? "ru",
            description: profileUser.description ?? "",
            links: profileUser.links ?? ""
        });
    }

    if (!authUser) {
        return <div>Не авторизован</div>;
    }

    if (!profileUser) {
        return <div>Загрузка профиля...</div>;
    }

    const user = profileUser;

    const handleSave = async () => {
        setStatus("loading");
        setError(null);

        try {
            await updateUserProfile(uid, {
                name: form.name,
                profession: form.profession,
                description: form.description,
                language: form.language,
                links: form.links
            });

            await dispatch(fetchUsers());

            setStatus("success");

            setTimeout(() => {
                setStatus("idle");
            }, 1500);

        }
        catch {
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
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                        />

                        <label className={styles.label}>Headline</label>
                        <Input
                            id="profession"
                            placeholder='Web developer, UX/UI Designer, and Teacher'
                            value={form.profession}
                            onChange={(e) => setForm({ ...form, profession: e.target.value })}
                        />

                        <Textarea
                            id="description"
                            placeholder='Tell us about yourself'
                            value={form.description}
                            onChange={(e) => setForm({ ...form, description: e.target.value })}
                        />

                        <label className={styles.label}>Description</label>


                        <Select
                            placeholder="Выбери язык"
                            value={form.language}
                            onChange={(value) => setForm({ ...form, language: value })}
                            options={[
                                { label: "Русский", value: "ru" },
                                { label: "English", value: "en" },
                            ]}
                        />

                        <label className={styles.label}>Links</label>
                        <Input
                            id="Links"
                            placeholder='twitter.com/johndoe'
                            value={form.links}
                            onChange={(e) => setForm({ ...form, links: e.target.value })}
                        />
                        <Input
                            id="Links"
                            placeholder='instagram.com/johndoe'
                            value={form.links}
                            onChange={(e) => setForm({ ...form, links: e.target.value })}
                        />
                        <Input
                            id="Links"
                            placeholder='byway.com'
                            value={form.links}
                            onChange={(e) => setForm({ ...form, links: e.target.value })}
                        />
                        {error && (
                            <p className={styles.error}>
                                {error}
                            </p>
                        )}
                        <ButtonDefualt
                            onClick={handleSave}
                            className={styles.button}
                            label={buttonLabel}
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