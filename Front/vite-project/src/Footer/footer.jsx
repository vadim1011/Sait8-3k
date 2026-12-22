import styles from './footer.module.scss'
import { Hero } from '../Photo.js'

export default function Footer() {
  return (
    <footer className={styles.foot}>
      <div className={styles.wrap}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <img
              className={styles.logo}
              src={Hero.Exo}
              alt="Exotic Indian Eats"
            />
            <p>
              Lorem ipsum dolor sit amet, consectetur
              <br />
              adipiscing elit, sed do eiusmod tempor
              <br />
              Sed ut perspiciatis unde omnis iste
            </p>
            <img className={styles.social} src={Hero.Sots} alt="Social media" />
          </div>
          <div className={styles.cols}>
            <div className={styles.col}>
              <h3>Menu</h3>
              <ul>
                <li>Home</li>
                <li>Our Menu</li>
                <li>About Us</li>
                <li>News</li>
              </ul>
            </div>
            <div className={styles.col}>
              <h3>Find Us</h3>
              <ul>
                <li>Manikonda, Hyderabad,</li>
                <li>Telangana, India, 500089</li>
                <li className={styles.gap}>+91 9515889944</li>
                <li className={styles.gap}>design@chasvi.com</li>
              </ul>
            </div>
          </div>
        </div>
        <div className={styles.bottom}>
          <p>&copy; Copyright Chasvi Co 2020, All right reserved.</p>
        </div>
      </div>
    </footer>
  )
}
