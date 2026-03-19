import styles from "./CourseCard.module.scss";
import { useAppContext } from "@/context/hooks";

interface CourseCardProps {
  id: number;
}

export function CourseCard({ id }: CourseCardProps) {
    const { courses } = useAppContext();
    const course = courses.find(c => c.id === id);
    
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

