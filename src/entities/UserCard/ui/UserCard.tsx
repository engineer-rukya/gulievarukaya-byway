import styles from "./UserCard.module.scss";
import { useAppSelector } from "@/shared/hooks/hooks";


interface UserCardProps {
  id: string;
}

export function UserCard({ id }: UserCardProps) {
  const users = useAppSelector((state) => state.users.data);
  const user = users.find(u => u.id === id);
  const loading = useAppSelector((state) => state.users.loading);

  if (loading) {
    return (
      <div className={styles.userCadr}>
        <div className={styles.grayCircle}></div>
        <div className={styles.description}>
          <p>Loading...</p>
        </div>
      </div>
    );
  }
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
