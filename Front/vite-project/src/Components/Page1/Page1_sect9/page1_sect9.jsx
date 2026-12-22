import { useEffect, useState } from 'react'
import api, { API_URL } from '../../../api/axios.js'
import css from './page1_sect9.module.scss'

export default function Page1_sect9() {
  const [posts, setPosts] = useState([])
  const [fetching, setFetching] = useState(true)
  const [issue, setIssue] = useState('')

  useEffect(() => {
    api
      .get('/api/recipes')
      .then((res) => {
        if (Array.isArray(res.data)) {
          setPosts(res.data)
        } else {
          setIssue('Неверный формат данных')
        }
      })
      .catch(() => {
        setIssue('Не удалось загрузить рецепты из базы данных')
      })
      .finally(() => {
        setFetching(false)
      })
  }, [])

  const ready = !fetching && !issue

  return (
    <section className={css.journal}>
      <div className={css.zone}>
        <div className={css.title}>
          <p>Recipes</p>
          <h2>Tips & Tricks</h2>
        </div>

        {fetching && <p className={css.pending}>Загрузка...</p>}
        {issue && <p className={css.fault}>{issue}</p>}

        {ready && (
          <div className={css.shelf}>
            {posts.map((post) => (
              <article key={post.id} className={css.block}>
                <div className={css.thumb}>
                  <img
                    src={`${API_URL}${post.image_url}`}
                    alt={post.title}
                  />
                </div>
                <div className={css.meta}>
                  <h3>{post.title}</h3>
                  <p>{post.description}</p>
                  <div className={css.writer}>
                    <span className={css.dot}></span>
                    <span>{post.author}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
