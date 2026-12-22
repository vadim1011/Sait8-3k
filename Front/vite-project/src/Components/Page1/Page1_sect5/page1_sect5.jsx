import css from './page1_sect5.module.scss'
import { Hero } from '../../../Photo.js'

const meals = [
  { title: 'Chicken Biryani', price: '$8.9' },
  { title: 'Chicken Tikka Masala', price: '$6.8' },
  { title: 'Chicken 65 Biryani', price: '$9.9' },
  { title: 'Chicken Curry Special', price: '$11.2' },
  { title: 'Methi Chaman', price: '$10.5' },
]

export default function Page1_sect5() {
  return (
    <section className={css.carte} id="menu">
      <div className={css.shell}>
        <div className={css.sheet}>
          {meals.map((meal) => (
            <div className={css.entry} key={meal.title}>
              <div className={css.caption}>
                <span>{meal.title}</span>
                <div className={css.dash}></div>
                <h3>{meal.price}</h3>
              </div>
              <p>Sed ut perspiciatis unde omnis iste natus ero</p>
            </div>
          ))}
        </div>

        <div className={css.plate}>
          <img src={Hero.Fuaa} alt="Indian dishes" />
        </div>
      </div>
    </section>
  )
}
