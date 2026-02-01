import styles from "./UserCard.module.scss";

type UserCardParams = {
  userName: string;
  userImgUrl: string;
  profession: string;
}

export function UserCard({ userImgUrl, userName, profession }: UserCardParams) {
  return (
    <div className={styles.userCadr}>
      <img src={userImgUrl} alt="Аватар преподавателя" className={styles.userImg} />
      <div className={styles.description}>
        <p className={styles.userName}>{userName}</p>
        <p className={styles.profession}>{profession}</p>
      </div>
    </div>
  )
}
