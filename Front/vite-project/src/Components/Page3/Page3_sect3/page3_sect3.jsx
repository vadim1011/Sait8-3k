import styles from './page3_sect3.module.scss'

export default function Page3_sect3() {
  return (
    <section className={styles.sect}>
      <div className={styles.container}>
        <div className={styles.media}></div>
        <div className={styles.right}>
          <span className={styles.quote}>&rdquo;</span>
          <div className={styles.card}>
            <span>Quotes</span>
            <h2>Our Founder</h2>
            <p>
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem
              accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
              quae ab illo inventore veritatis et quasi architecto beatae vitae
              dicta sunt explicabo.
            </p>
            <h4>Andrew Jonshon</h4>
          </div>
        </div>
      </div>
    </section>
  )
}
