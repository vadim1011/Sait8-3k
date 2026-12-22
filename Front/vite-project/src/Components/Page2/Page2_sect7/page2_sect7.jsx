import styles from './page2_sect7.module.scss'
import { Hero } from '../../../Photo.js'

export default function Page2_sect7() {
  return (
    <section className={styles.sect}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <p>Discover</p>
          <h2>The Best Ingredients</h2>
        </div>
        <div className={styles.video}>
          <button type="button" className={styles.play} aria-label="Play video">
            <img src={Hero.Vide} alt="Play" />
          </button>
        </div>
      </div>
    </section>
  )
}
