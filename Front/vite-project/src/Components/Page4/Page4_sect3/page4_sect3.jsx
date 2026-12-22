import styles from './page4_sect3.module.scss'

export default function Page4_sect3() {
  return (
    <section className={styles.sect}>
      <div className={styles.container}>
        <div className={styles.hours}>
          <h2>Opening Hours</h2>
          <ul>
            <li>
              <span className={styles.day}>Monday</span>
              <span className={styles.time}>: 09.00 - 23.00</span>
            </li>
            <li>
              <span className={styles.day}>Tuesday</span>
              <span className={styles.time}>: 09.00 - 23.00</span>
            </li>
            <li>
              <span className={styles.day}>Wednesday</span>
              <span className={styles.time}>: 09.00 - 23.00</span>
            </li>
            <li>
              <span className={styles.day}>Thursday</span>
              <span className={styles.time}>: 09.00 - 23.00</span>
            </li>
            <li>
              <span className={styles.day}>Friday</span>
              <span className={styles.time}>: 09.00 - 23.00</span>
            </li>
            <li>
              <span className={styles.day}>Saturday</span>
              <span className={styles.time}>: 09.00 - 23.00</span>
            </li>
            <li>
              <span className={styles.day}>Sunday</span>
              <span className={styles.closed}>Closed</span>
            </li>
          </ul>
        </div>
        <div className={styles.boxes}>
          <div className={styles.mid}>
            <div className={styles.top}></div>
            <div className={styles.bottom}></div>
          </div>
          <div className={styles.right}>
            <div className={styles.tall}></div>
          </div>
        </div>
      </div>
    </section>
  )
}
