import styles from './Button.module.scss'
import buttom from '../../assets/icon/chevron-right.svg' 

type Props = {
  title: string;
};

export function Button({title }: Props) {
  return (
    <button className={styles.button}>
        {title} <img src={buttom} alt="" />
    </button>
  )
}
