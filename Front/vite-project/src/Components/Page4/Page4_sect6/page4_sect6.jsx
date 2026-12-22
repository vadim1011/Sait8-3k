import styles from './page4_sect6.module.scss'
import { Hero } from '../../../Photo.js'

export default function Page4_sect6() {
  return (
    <section
      className={styles.sect}
      style={{ backgroundImage: `url(${Hero.GTA})` }}
    >
      <div className={styles.controls}>
        <button type="button" className={styles.plus}>
          +
        </button>
        <button type="button" className={styles.minus}>
          -
        </button>
      </div>
      <img className={styles.pin} src={Hero.Point} alt="Location" />
    </section>
  )
}
