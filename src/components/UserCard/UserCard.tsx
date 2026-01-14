import styles from "./UserCard.module.scss";
import avatar from "../../assets/img/avatar.jpg";

type User = {
  id: number;
  name: string;
  avatarUrl: string;
  random?: number | string;
};

const users: User[] = [
  { id: 1, name: "Nikita", avatarUrl: avatar, random: 928 },
  { id: 12, name: "Oleg", avatarUrl: avatar, random: "1" },
  { id: 24, name: "German", avatarUrl: avatar, random: "31" },
  { id: 31, name: "Vlad", avatarUrl: avatar, random: 17 },
];

export function UserCard() {
  return (
    <div className={styles["users-list"]}>
      {users.map((user) => (
        <div key={user.id} className={styles.root} data-user-id={user.id}>
          <img
            className={styles.img}
            src={user.avatarUrl}
            alt={`${user.name}'s avatar`}
          />
          <div className={styles.text}>
            <p className={styles.name}>{user.name}</p>
            {user.random && (
              <p className={styles.title}>Random: {user.random}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
