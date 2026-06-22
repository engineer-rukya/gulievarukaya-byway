import styles from "./CoursesList.module.scss";
import {
    SectionTopCourses,
    SectionTopInstructor,
    Menu
} from "@/widgets"
import { CoursesLayout } from "@/shared";

function CoursesList() {
    return (
        <>
            <main className={styles.main}>
                <h2 className={styles.title}>All courses</h2>
                <CoursesLayout sidebar={<Menu />}>
                    <SectionTopCourses showTitle={false} />
                </CoursesLayout>
                <SectionTopInstructor />
                <SectionTopCourses />
            </main>
        </>
    );
}

export default CoursesList
