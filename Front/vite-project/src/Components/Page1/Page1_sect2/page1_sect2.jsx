import css from './page1_sect2.module.scss'
import { Hero } from '../../../Photo.js'

const rows = [
  [
    { icon: Hero.middleEastIcon, name: 'Middle - East Food' },
    { icon: Hero.koreanIcon, name: 'Korean Food' },
  ],
  [
    { icon: Hero.westernIcon, name: 'Western Food' },
    { icon: Hero.chineseIcon, name: 'Chinese Food' },
  ],
]

export default function Page1_sect2() {
  return (
    <section className={css.band}>
      <div className={css.inner}>
        <div className={css.intro}>
          <img src={Hero.Discover} alt="Discover" />
          <h2>Our Specialist Cuisine</h2>
        </div>

        <div className={css.list}>
          {rows.map((pair, idx) => (
            <div className={css.strip} key={idx}>
              {pair.map((item) => (
                <div className={css.tile} key={item.name}>
                  <div className={css.head}>
                    <img src={item.icon} alt={item.name} />
                    <h3>{item.name}</h3>
                  </div>
                  <p>
                    Sed ut perspiciatis unde omnis iste natus error sit
                    <br />
                    voluptatem accusantium doloremque laudantium,
                  </p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
