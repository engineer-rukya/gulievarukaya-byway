import styles from "./SectionTopInstructor.module.scss";
import { UserCard } from "@/entities"
import { Button } from "@/shared";
import { useMockContext } from "@/context/hooks";

export function SectionTopInstructor() {
    const {user: mockUserInstructors} = useMockContext();
    return (
        <section className={styles.instructors}>
            <div className={styles.titleBlock}>
                <h2 className={styles.label}>Top Instructors</h2>
                <Button label="See all" onClick={() => console.log("See all instructors clicked")}/>
            </div>
            <div className={styles.instructorCadrs}>
                {mockUserInstructors.map((user) => (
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
