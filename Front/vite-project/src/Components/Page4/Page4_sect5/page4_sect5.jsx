import styles from './page4_sect5.module.scss'
import { Hero } from '../../../Photo.js'

export default function Page4_sect5() {
  return (
    <section className={styles.sect}>
      <div className={styles.container}>
        <div className={styles.item}>
          <img src={Hero.Fas} alt="Facebook" />
        </div>
        <div className={styles.item}>
          <img src={Hero.T} alt="Twitter" />
        </div>
        <div className={styles.item}>
          <img src={Hero.I} alt="Instagram" />
        </div>
        <div className={styles.item}>
          <img src={Hero.Yt} alt="YouTube" />
        </div>
        <div className={styles.item}>
          <img src={Hero.Line} alt="Line" />
        </div>
      </div>
    </section>
  )
}
