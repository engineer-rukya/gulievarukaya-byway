import styles from "./SectionTopInstructor.module.scss";
import { UserCard } from "@/entities"
import { mockInstructors } from "@/shared/mocks/users"
import { Button } from "@/shared";

export function SectionTopInstructor() {
    return (
        <section className={styles.instructors}>
            <div className={styles.titleBlock}>
                <h2 className={styles.label}>Top Instructors</h2>
                <Button label="See all" />
            </div>
            <div className={styles.instructorCadrs}>
                {mockInstructors.map((user) => (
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
