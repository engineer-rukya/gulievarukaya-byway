import styles from './Courses.module.scss';
import avatar from '../../assets/img/cover.jpg';

type Course = {
  id: number;
  title: string;
  description: string;
  price: number;
  avatarUrl: string;
};


const courses: Course[] = [
  {
    id: 1,
    title: 'TypeScript Pro',
    description: 'Продвинутый курс по TypeScript',
    price: 3990,
    avatarUrl: avatar,
  },
  {
    id: 2,
    title: 'React Mastery',
    description: 'Освой React с нуля до профи',
    price: 4990,
    avatarUrl: avatar,
  },
  {
    id: 3,
    title: 'Node.js Essentials',
    description: 'Backend для начинающих',
    price: 2990,
    avatarUrl: avatar,
  },
    {
    id: 4,
    title: 'Node.js Essentials',
    description: 'Backend для начинающих',
    price: 2990,
    avatarUrl: avatar,
  },
];


export function CoursesList() {
  return (
    <div className={styles['courses-list']}>
      {courses.map(course => (
        <div key={course.id} className={styles.root} data-course-id={course.id}>
          <img
            className={styles.img}
            src={course.avatarUrl}
            alt={`${course.title} cover`}
          />
          <div className={styles.text}>
            <p className={styles.description}>{course.description}</p>
            <p className={styles.title}>{course.title}</p>
            <p className={styles.price}>{course.price} ₽</p>
          </div>
        </div>
      ))}
    </div>
  );
}
