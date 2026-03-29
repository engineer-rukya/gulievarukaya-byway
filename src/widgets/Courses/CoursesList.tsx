import styles from "./CoursesList.module.scss";
import {
    Header,
    SectionTopCourses,
    SectionTopInstructor,
    Footer,
    Menu,
} from "@/widgets"

function CoursesList() {
    return (
        <>
            <Header />
            <main className={styles.main}>
                <h2 className={styles.title}>All courses</h2>
                <div className={styles.top}>
                    <div className={styles.sidebar}>
                        <Menu />
                    </div>
                    <div className={styles.content}>
                        <SectionTopCourses showTitle={false} />
                    </div>
                </div>
                <div className={styles.containers}>
                    <SectionTopInstructor />
                    <SectionTopCourses />
                </div>
            </main>
            <Footer />
        </>
    );
}

export default CoursesList;
