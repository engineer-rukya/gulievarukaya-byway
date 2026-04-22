import styles from "./CourseCard.module.scss";
import { useAppSelector } from "@/shared/hooks/hooks";


interface CourseCardProps {
    id: string;
}

export function CourseCard({ id }: CourseCardProps) {
    const courses = useAppSelector((state) => state.courses.data);
    const course = courses.find(c => c.id === id);
    const loading = useAppSelector((state) => state.courses.loading);
    if (loading) {
        return (
            <article className={styles.courseCard}>
                <div className={styles.grayCircle}></div>
                <div className={styles.textBlock}>
                    <p>Loading...</p>
                </div>
            </article>
        );
    }
    if (!course) return null;
    return (
        <article className={styles.courseCard}>
            <img
                src={course.courseImgUrl}
                alt="Карточка курса"
                className={styles.courseImg} />
            <div className={styles.textBlock}>
                <p className={styles.discription}>{course.discription}</p>
                <p className={styles.title}>{course.title}</p>
                <p className={styles.price}>{course.price} ₽</p>
            </div>
        </article>
    )
}

