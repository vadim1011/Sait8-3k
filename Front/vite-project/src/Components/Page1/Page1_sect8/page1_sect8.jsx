import { useEffect, useState } from 'react'
import api from '../../../api/axios.js'
import css from './page1_sect8.module.scss'

export default function Page1_sect8() {
  const [items, setItems] = useState([])
  const [index, setIndex] = useState(0)
  const [loading, setLoading] = useState(true)
  const [problem, setProblem] = useState('')

  useEffect(() => {
    api
      .get('/api/testimonials')
      .then((response) => {
        if (Array.isArray(response.data)) {
          setItems(response.data)
        } else {
          setProblem('Неверный формат данных')
        }
      })
      .catch(() => {
        setProblem('Не удалось загрузить отзывы из базы данных')
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  function step(delta) {
    if (!items.length) return
    setIndex((pos) => (pos + delta + items.length) % items.length)
  }

  const shown = items[index]

  return (
    <section className={css.feedback}>
      <div className={css.content}>
        <div className={css.header}>
          <h3>Testimonials</h3>
          <h2>Customer Reviews</h2>
        </div>

        {loading && <p className={css.loader}>Загрузка...</p>}
        {problem && <p className={css.alert}>{problem}</p>}

        {!loading && !problem && shown && (
          <div className={css.track}>
            <button
              type="button"
              className={css.control}
              onClick={() => step(-1)}
              aria-label="Previous review"
            >
              &#8249;
            </button>

            <div className={css.slide}>
              <p className={css.speech}>{shown.review_text}</p>
              <span className={css.mark}>&rdquo;</span>
              <h4 className={css.guest}>{shown.author_name}</h4>
            </div>

            <button
              type="button"
              className={css.control}
              onClick={() => step(1)}
              aria-label="Next review"
            >
              &#8250;
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
