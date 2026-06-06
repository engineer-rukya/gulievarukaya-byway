import styles from "./CoursesList.module.scss";
import {
    Header,
    SectionTopCourses,
    SectionTopInstructor,
    CoursesLayout,
    Footer,
    Menu
} from "@/widgets"

function CoursesList() {
    return (
        <>
            <Header />
            <main className={styles.main}>
                <h2 className={styles.title}>All courses</h2>
                <CoursesLayout sidebar={<Menu />}>
                    <SectionTopCourses showTitle={false} />
                </CoursesLayout>
                <SectionTopInstructor />
                <SectionTopCourses />
            </main>
            <Footer />
        </>
    );
}

export default CoursesList
