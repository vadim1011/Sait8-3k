import { useEffect, useState } from 'react'
import api from '../../../api/axios.js'
import { Hero } from '../../../Photo.js'
import css from './page2_sect3.module.scss'

export default function Page2_sect3() {
  const [list, setList] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api
      .get('/api/menu')
      .then((res) => {
        if (Array.isArray(res.data)) {
          setList(res.data)
        } else {
          setError('Неверный формат данных')
        }
      })
      .catch(() => {
        setError('Не удалось загрузить меню из базы данных')
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  return (
    <section className={css.block}>
      <div className={css.wrap}>
        <div className={css.menu}>
          <h2>Appertizer</h2>
          {loading && <p className={css.loading}>Загрузка...</p>}
          {error && <p className={css.error}>{error}</p>}
          {!loading && !error && (
            <div className={css.rows}>
              {list.map((dish) => (
                <div key={dish.id} className={css.row}>
                  <div className={css.head}>
                    <span>{dish.title}</span>
                    <div className={css.line}></div>
                    <h3>{dish.price}</h3>
                  </div>
                  <p>{dish.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className={css.pics}>
          <div className={css.left}>
            <img className={css.first} src={Hero.Ed} alt="Chilli Paneer" />
            <img className={css.second} src={Hero.De} alt="Chicken Lollipop" />
          </div>
          <div className={css.right}>
            <img
              className={css.third}
              src={Hero.Blin}
              alt="Veg Spring Rolls"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
