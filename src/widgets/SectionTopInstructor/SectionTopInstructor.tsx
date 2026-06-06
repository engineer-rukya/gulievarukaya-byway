import styles from "./SectionTopInstructor.module.scss";
import { UserCard } from "@/entities"
import { ButtonDefualt, useAppSelector } from "@/shared";

export function SectionTopInstructor() {
    const { data: users, loading, error } = useAppSelector(
        (state) => state.users
    );

    if (loading) return <p>Loading...</p>;

    if (error) return <p>Error: {error}</p>;

    if (!users || users.length === 0) {
        return <p>Нет инструкторов</p>;
    }

    return (
        <section className={styles.instructors}>
            <div className={styles.titleBlock}>
                <h2 className={styles.label}>Top Instructors</h2>
                <ButtonDefualt herf="#" label="See all" onClick={() => console.log("See all instructors clicked")} />
            </div>
            <div className={styles.instructorCadrs}>
                {users.map((user) => (
                    <UserCard
                        key={user.uid}
                        uid={user.uid}
                    />
                ))}
            </div>
        </section>
    )
};
