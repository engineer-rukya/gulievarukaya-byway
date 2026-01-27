import styles from "./CoursCard.module.scss";

type CoursCardParams = {
    title: string;
    discription: string;
    price: number;
    courseImgUrl: string;
};

export function CoursCard({ title, discription, price, courseImgUrl }: CoursCardParams) {
    return (
        <article className={styles.courseCard}>
            <img
                src={courseImgUrl}
                alt="Карточка курса"
                className={styles.courseImg} />
            <div className={styles.textBlock}>
                <p className={styles.discription}>{discription}</p>
                <p className={styles.title}>{title}</p>
                <p className={styles.price}>{price} ₽</p>
            </div>
        </article>
    )
}

