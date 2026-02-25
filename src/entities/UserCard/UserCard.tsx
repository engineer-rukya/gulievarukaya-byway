import styles from "./UserCard.module.scss";
import { useAppContext } from "@/context/hooks";

interface UserCardProps {
  id: number;
}

export function UserCard({ id }: UserCardProps) {
  const { users } = useAppContext();

  const user = users.find(u => u.id === id);

  if (!user) return null;

  return (
    <div className={styles.userCadr}>
      <img
        src={user.userImgUrl}
        alt="Аватар преподавателя"
        className={styles.userImg}
      />
      <div className={styles.description}>
        <p className={styles.userName}>{user.name}</p>
        <p className={styles.profession}>{user.profession}</p>
      </div>
    </div>
  )
}
