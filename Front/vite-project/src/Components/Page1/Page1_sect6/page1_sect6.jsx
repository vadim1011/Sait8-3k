import { useEffect, useState } from 'react'
import api, { API_URL } from '../../../api/axios.js'
import css from './page1_sect6.module.scss'

export default function Page1_sect6() {
  const [offers, setOffers] = useState([])
  const [busy, setBusy] = useState(true)
  const [fail, setFail] = useState('')
  const [picked, setPicked] = useState(1)

  useEffect(() => {
    api
      .get('/api/packages')
      .then((res) => {
        if (Array.isArray(res.data)) {
          setOffers(res.data)
        } else {
          setFail('Неверный формат данных')
        }
      })
      .catch(() => {
        setFail('Не удалось загрузить предложения из базы данных')
      })
      .finally(() => {
        setBusy(false)
      })
  }, [])

  return (
    <section className={css.combos}>
      <div className={css.box}>
        <div className={css.top}>
          <p>Combo Offers</p>
          <h2>Best Recommendation Menu</h2>
        </div>

        {busy && <p className={css.wait}>Загрузка...</p>}
        {fail && <p className={css.warn}>{fail}</p>}

        {!busy && !fail && (
          <div className={css.grid}>
            {offers.map((offer, idx) => {
              const open = picked === idx
              const cls = open ? `${css.slot} ${css.open}` : css.slot

              return (
                <div
                  key={offer.id}
                  className={cls}
                  onClick={() => setPicked(idx)}
                >
                  <img
                    className={css.pic}
                    src={`${API_URL}${offer.image_url}`}
                    alt={offer.title}
                  />
                  <div className={css.overlay}>
                    <div className={css.bar}>
                      <span className={css.rule}></span>
                      <h3>{offer.title}</h3>
                    </div>

                    {open && (
                      <div className={css.body}>
                        <p className={css.desc}>{offer.items}</p>
                        <div className={css.cost}>
                          <span className={css.sum}>{offer.price}</span>
                          <span className={css.note}>{offer.price_unit}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
