import styles from "./SectionTopInstructor.module.scss";
import { UserCard } from "@/entities"
import { Button } from "@/shared";
import { useAppContext } from "@/context/hooks";

export function SectionTopInstructor() {
    const { users } = useAppContext();
    return (
        <section className={styles.instructors}>
            <div className={styles.titleBlock}>
                <h2 className={styles.label}>Top Instructors</h2>
                <Button herf="#" label="See all" onClick={() => console.log("See all instructors clicked")} />
            </div>
            <div className={styles.instructorCadrs}>
                {users.map((user) => (
                    <UserCard
                        key={user.id}
                        id={user.id}
                    />
                ))}
            </div>
        </section>
    )
};
