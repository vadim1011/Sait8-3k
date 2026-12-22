import css from './page1_sect1.module.scss'
import { Hero } from '../../../Photo.js'

export default function Page1_sect1() {
  const bg = { backgroundImage: `url(${Hero.HRO})` }

  return (
    <section className={css.hero} style={bg}>
      <div className={css.wrap}>
        <div className={css.copy}>
          <img className={css.badge} src={Hero.Welcome} alt="Welcome" />
          <h1>
            The Authentic
            <br />
            South Indian Food
          </h1>
          <p>
            Sed ut perspiciatis unde omnis iste natus error sit
            <br className={css.line} />
            voluptatem accusantium doloremque laudantium
          </p>
          <button className={css.btn} type="button">
            KNOW MORE
          </button>
        </div>

        <div className={css.media}>
          <img className={css.dish} src={Hero.biryani} alt="Biryani" />
        </div>
      </div>
    </section>
  )
}
