import { useEffect, useState } from 'react'
import api from '../../../api/axios.js'
import { Hero } from '../../../Photo.js'
import styles from './page2_sect4.module.scss'

export default function Page2_sect4() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  useEffect(() => {
    api
      .get('/api/main-courses')
      .then((res) => {
        if (Array.isArray(res.data)) {
          setItems(res.data)
        } else {
          setError('Неверный формат данных')
        }
      })
      .catch(() => {
        setError('Не удалось загрузить основные блюда из базы данных')
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])
  return (
    <section className={styles.sect}>
      <div className={styles.container}>
        <div className={styles.photos}>
          <div className={styles.top}>
            <img className={styles.main} src={Hero.Main} alt="Chicken dish" />
            <img className={styles.roy} src={Hero.Roy} alt="Paneer Butter Masala" />
          </div>
          <img className={styles.eow} src={Hero.Eow} alt="Indian main courses" />
        </div>
        <div className={styles.menu}>
          <h2>Main Course</h2>
          {loading && <p className={styles.status}>Загрузка...</p>}
          {error && <p className={styles.error}>{error}</p>}
          {!loading && !error && (
            <div className={styles.list}>
              {items.map((item) => (
                <div key={item.id} className={styles.item}>
                  <div className={styles.head}>
                    <span>{item.title}</span>
                    <div className={styles.dots}></div>
                    <h3>{item.price}</h3>
                  </div>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
