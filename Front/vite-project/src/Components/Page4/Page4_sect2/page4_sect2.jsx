import styles from './page4_sect2.module.scss'
import { Hero } from '../../../Photo.js'

export default function Page4_sect2() {
  return (
    <section className={styles.sect}>
      <div className={styles.container}>
        <div className={styles.left}>
          <p className={styles.sub}>Reach Us</p>
          <h2>Get in Touch with Us</h2>
          <p className={styles.desc}>
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
            quae ab illo inventore veritatis et quasi architecto beatae vitae
            dicta sunt
          </p>
          <div className={styles.contacts}>
            <div className={styles.contact}>
              <div className={styles.icon}>
                <img src={Hero.Tel} alt="Telephone" />
              </div>
              <div>
                <h3>+91 9515 889 944</h3>
                <span>Telephone</span>
              </div>
            </div>
            <div className={styles.contact}>
              <div className={styles.icon}>
                <svg viewBox="0 0 24 24" width="20" height="20" fill="#ffffff">
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
              </div>
              <div>
                <h3>hello@exoticindiaeats.com</h3>
                <span>Email</span>
              </div>
            </div>
            <div className={styles.contact}>
              <div className={styles.icon}>
                <svg viewBox="0 0 24 24" width="20" height="20" fill="#ffffff">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
                </svg>
              </div>
              <div>
                <h3>Braga St 28, Bandung, West Java</h3>
                <span>Location</span>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.form}>
          <h3>Contact Form</h3>
          <div className={styles.fields}>
            <input type="text" placeholder="Name" />
            <input type="email" placeholder="Email" />
            <div className={styles.row}>
              <input type="text" placeholder="Phone Number" />
              <input type="text" placeholder="Subject" />
            </div>
            <textarea placeholder="Message.." rows="5"></textarea>
          </div>
          <button type="button" className={styles.submit}>
            SUBMIT
          </button>
        </div>
      </div>
    </section>
  )
}
