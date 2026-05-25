import styles from "./SectionTopInstructor.module.scss";
import { UserCard } from "@/entities"
import { ButtonDefualt } from "@/shared";
import { useAppSelector } from "@/shared/hooks/hooks";


export function SectionTopInstructor() {
    const { data: users, loading, error } = useAppSelector(
        (state) => state.users
    );

    if (loading) return <div><p>Loading...</p></div>;

    if (error) return <div><p>Error: {error}</p></div>;

    if (!users || users.length === 0) {
        return <div><p>Нет инструкторов</p></div>;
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
