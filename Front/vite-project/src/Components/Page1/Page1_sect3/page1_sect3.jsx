import css from './page1_sect3.module.scss'
import { Hero } from '../../../Photo.js'

const shots = [
  { key: 'first', src: Hero.Potoone, alt: 'Restaurant interior' },
  { key: 'second', src: Hero.Pototwo, alt: 'Restaurant hall' },
]

export default function Page1_sect3() {
  return (
    <section className={css.story}>
      <div className={css.frame}>
        <div className={css.gallery}>
          {shots.map((shot) => (
            <img
              key={shot.key}
              className={css[shot.key]}
              src={shot.src}
              alt={shot.alt}
            />
          ))}
        </div>

        <div className={css.holder}>
          <div className={css.panel}>
            <span>About Us</span>
            <h2>Our Story Make History</h2>
            <p>
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem
              accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
              quae ab illo inventore veritatis et quasi architecto
            </p>
            <a href="#about">Read More →</a>
          </div>
        </div>
      </div>
    </section>
  )
}
