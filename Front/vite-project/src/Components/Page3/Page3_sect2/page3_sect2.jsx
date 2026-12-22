import styles from './page3_sect2.module.scss'
import { Hero } from '../../../Photo.js'

export default function Page3_sect2() {
  return (
    <section className={styles.sect}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.heading}>
            <span>About Us</span>
            <h2>
              High Service for All
              <br />
              Customer
            </h2>
          </div>
          <p className={styles.desc}>
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
            quae ab illo inventore veritatis et quasi architecto beatae vitae
            dicta sunt explicabo.
          </p>
        </div>
        <div className={styles.photo}>
          <img src={Hero.Rest} alt="Restaurant interior" />
        </div>
        <div className={styles.stats}>
          <div className={styles.stat}>
            <h3>8</h3>
            <p>Years Experience</p>
          </div>
          <div className={styles.stat}>
            <h3>50+</h3>
            <p>Menu Dishes</p>
          </div>
        </div>
      </div>
    </section>
  )
}
