import css from './page1_sect10.module.scss'

export default function Page1_sect10() {
  return (
    <section className={css.digest}>
      <div className={css.span}>
        <div className={css.lead}>
          <p>Newsletter</p>
          <h2>Subscribe Now !</h2>
        </div>

        <div className={css.signup}>
          <input type="email" placeholder="Your Email" />
          <button type="button">SUBSCRIBE</button>
        </div>
      </div>
    </section>
  )
}
