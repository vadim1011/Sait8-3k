import css from './page1_sect4.module.scss'
import { Hero } from '../../../Photo.js'

export default function Page1_sect4() {
  const poster = { backgroundImage: `url(${Hero.Fon222})` }

  return (
    <section className={css.banner} style={poster}>
      <div className={css.stage}>
        <button className={css.trigger} type="button" aria-label="Play video">
          <img src={Hero.Vide} alt="Play" />
        </button>
      </div>
    </section>
  )
}
