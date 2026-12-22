import styles from './page3_sect4.module.scss'
import { Hero } from '../../../Photo.js'

export default function Page3_sect4() {
  return (
    <section className={styles.sect}>
      <div className={styles.container}>
        <div className={styles.left}>
          <h2>Our Vision &amp; Mission</h2>
          <div className={styles.list}>
            <div className={styles.item}>
              <img src={Hero.Bur2} alt="Delicious Cuisine" />
              <div>
                <h3>Delicious Cuisine</h3>
                <p>
                  Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                  accusantium
                </p>
              </div>
            </div>
            <div className={styles.item}>
              <img src={Hero.Var} alt="Fast Delivery" />
              <div>
                <h3>Fast Delivery</h3>
                <p>
                  Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                  accusantium
                </p>
              </div>
            </div>
            <div className={styles.item}>
              <img src={Hero.Dos} alt="Professional Chef" />
              <div>
                <h3>Professional Chef</h3>
                <p>
                  Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                  accusantium
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.wrap}>
          <div className={styles.video}>
            <button type="button" className={styles.play} aria-label="Play video">
              <img src={Hero.Vide} alt="Play" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
