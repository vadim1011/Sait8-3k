import { useEffect, useState } from 'react'
import api, { API_URL } from '../../../api/axios.js'
import css from './page2_sect2.module.scss'

export default function Page2_sect2() {
  const [deals, setDeals] = useState([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState('')

  useEffect(() => {
    api
      .get('/api/promo-dishes')
      .then((res) => {
        if (Array.isArray(res.data)) {
          setDeals(res.data)
        } else {
          setErr('Неверный формат данных')
        }
      })
      .catch(() => {
        setErr('Не удалось загрузить акции из базы данных')
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  return (
    <section className={css.promo}>
      <div className={css.deck}>
        <div className={css.caption}>
          <p>Hot Promo</p>
          <h2>Special Offer on Sunday</h2>
        </div>

        {loading && <p className={css.info}>Загрузка...</p>}
        {err && <p className={css.fail}>{err}</p>}

        {!loading && !err && (
          <div className={css.board}>
            {deals.map((deal) => (
              <article key={deal.id} className={css.piece}>
                <div className={css.crop}>
                  <img
                    src={`${API_URL}${deal.image_url}`}
                    alt={deal.title}
                  />
                  {deal.discount && (
                    <span className={css.tag}>{deal.discount}</span>
                  )}
                </div>
                <h3>{deal.title}</h3>
                <span className={css.rate}>{deal.price}</span>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
