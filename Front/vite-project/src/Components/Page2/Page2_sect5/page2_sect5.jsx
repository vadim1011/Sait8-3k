import { useEffect, useState } from 'react'
import api from '../../../api/axios.js'
import { Hero } from '../../../Photo.js'
import styles from './page2_sect5.module.scss'

export default function Page2_sect5() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  useEffect(() => {
    api
      .get('/api/exotic-biryanis')
      .then((res) => {
        if (Array.isArray(res.data)) {
          setItems(res.data)
        } else {
          setError('Неверный формат данных')
        }
      })
      .catch(() => {
        setError('Не удалось загрузить меню бирьяни из базы данных')
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])
  return (
    <section className={styles.sect}>
      <div className={styles.container}>
        <div className={styles.menu}>
          <h2>Exotic Biryani&apos;s</h2>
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
        <div className={styles.photos}>
          <img className={styles.kyr} src={Hero.Kyr} alt="Chicken Biryani" />
          <div className={styles.bottom}>
            <img className={styles.plo} src={Hero.Plo} alt="Vegetable Biryani" />
            <img className={styles.pli} src={Hero.Pli} alt="Prawn Biryani" />
          </div>
        </div>
      </div>
    </section>
  )
}
