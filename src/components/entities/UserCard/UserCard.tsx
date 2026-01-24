import styles from "./UserCard.module.scss";
import { avatarUser } from "@/assets"
import { Heading } from "@/components";


type UserParams = {
  id: number;
  name: string;
  avatarUrl: string;
  description: string;
};

const users: UserParams[] = [
  { id: 1, name: "Ronald Richards", avatarUrl: avatarUser, description: "UI/UX Designer" },
  { id: 2, name: "Ronald Richards", avatarUrl: avatarUser, description: "UI/UX Designer" },
  { id: 3, name: "Ronald Richards", avatarUrl: avatarUser, description: "UI/UX Designer" },
  { id: 4, name: "Ronald Richards", avatarUrl: avatarUser, description: "UI/UX Designer" },

];

export function UserCard() {
  return (
    <section className={styles.usersList}>
      <article className={styles.heading}>
        <Heading title="Top Instructors" />
      </article>
      <div className={styles.cardsWrapper}>
        {users.map((user) => (
          <article key={user.id} className={styles.root} data-user-id={user.id}>
            <img
              className={styles.img}
              src={user.avatarUrl}
              alt={`${user.name}'s avatar`}
            />
            <div className={styles.textBlock}>
              <p className={styles.name}>{user.name}</p>
              {user.description && (
                <p className={styles.title}>{user.description}</p>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
