import styles from "./courses-list.module.scss";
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
                <div className={styles.top}>
                    <div className={styles.sidebar}>
                        <Menu />
                    </div>
                    <div className={styles.content}>
                        <SectionTopCourses />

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
