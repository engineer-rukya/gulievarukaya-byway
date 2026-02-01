import styles from "./UserSection.module.scss";
import { TitleBlock, UserCard } from "@/entities"
import { avatarUser } from "@/assets";

export const instructors = [
    { id: 1, name: "Ronald Richards", userImgUrl: avatarUser, profession: "UI/UX Designer" },
    { id: 2, name: "Ronald Richards", userImgUrl: avatarUser, profession: "UI/UX Designer" },
    { id: 3, name: "Ronald Richards", userImgUrl: avatarUser, profession: "UI/UX Designer" },
    { id: 4, name: "Ronald Richards", userImgUrl: avatarUser, profession: "UI/UX Designer" },

];

export function UserSection() {
    return (
        <section className={styles.instructors}>
            <TitleBlock title="Top Instructors" />
            <div className={styles.instructorsBlock}>
                {instructors.map((user) => (
                    <UserCard
                        userImgUrl={user.userImgUrl}
                        userName={user.name}
                        profession={user.profession}
                        key={user.id}
                    />
                ))}
            </div>
        </section>
    )
};
