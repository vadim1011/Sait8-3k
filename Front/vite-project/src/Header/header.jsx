import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import api from '../api/axios.js'
import styles from './header.module.scss'
import { Hero } from '../Photo.js'

export default function Header() {
  const location = useLocation()
  const isLight = location.pathname !== '/'
  const [showModal, setShowModal] = useState(false)
  const [isRegister, setIsRegister] = useState(false)
  const [message, setMessage] = useState('')
  const [isError, setIsError] = useState(false)
  const [loading, setLoading] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [userAge, setUserAge] = useState('')
  const [loginUsername, setLoginUsername] = useState('')
  const [loginPassword, setLoginPassword] = useState('')

  const openLogin = () => {
    setIsRegister(false)
    setMessage('')
    setIsError(false)
    setShowModal(true)
  }

  const openRegister = () => {
    setIsRegister(true)
    setMessage('')
    setIsError(false)
    setShowModal(true)
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setMessage('')
    setIsError(false)
    setLoading(true)
    try {
      const response = await api.post('/api/auth/login', {
        name_user: loginUsername,
        password: loginPassword,
      })
      setMessage(response.data.message || 'Вход успешен!')
      setLoginUsername('')
      setLoginPassword('')
    } catch (error) {
      setMessage(error.response?.data?.error || 'Ошибка входа')
      setIsError(true)
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = async (e) => {
    e.preventDefault()
    setMessage('')
    setIsError(false)
    setLoading(true)
    try {
      const response = await api.post('/api/auth/register', {
        name_user: username,
        password: password,
        age_user: userAge,
      })
      setMessage(response.data.message || 'Регистрация успешна!')
      setUsername('')
      setPassword('')
      setUserAge('')
    } catch (error) {
      setMessage(error.response?.data?.error || 'Ошибка регистрации')
      setIsError(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <header className={`${styles.header} ${isLight ? styles.light : ''}`}>
        <div className={styles.container}>
          <NavLink to="/" className={styles.logo}>
            <img src={Hero.Groueef} alt="Exotic Indian Eats" />
          </NavLink>
          <div className={styles.right}>
            <nav className={styles.nav}>
              <NavLink
                to="/"
                end
                className={({ isActive }) => (isActive ? styles.active : '')}
              >
                Home
              </NavLink>
              <NavLink
                to="/menu"
                className={({ isActive }) => (isActive ? styles.active : '')}
              >
                Our Menu
              </NavLink>
              <NavLink
                to="/about"
                className={({ isActive }) => (isActive ? styles.active : '')}
              >
                About Us
              </NavLink>
              <NavLink
                to="/more"
                className={({ isActive }) => (isActive ? styles.active : '')}
              >
                More
              </NavLink>
            </nav>
            <div className={styles.auth}>
              <button type="button" onClick={openLogin}>
                Вход
              </button>
              <button type="button" onClick={openRegister}>
                Регистрация
              </button>
            </div>
          </div>
        </div>
      </header>
      {showModal && (
        <div
          className={styles.overlay}
          onClick={() => setShowModal(false)}
        >
          <div
            className={styles.modal}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className={styles.close}
              onClick={() => setShowModal(false)}
            >
              &times;
            </button>
            <div className={styles.tabs}>
              <button
                type="button"
                className={!isRegister ? styles.selected : ''}
                onClick={() => {
                  setIsRegister(false)
                  setMessage('')
                }}
              >
                Вход
              </button>
              <button
                type="button"
                className={isRegister ? styles.selected : ''}
                onClick={() => {
                  setIsRegister(true)
                  setMessage('')
                }}
              >
                Регистрация
              </button>
            </div>
            {isRegister ? (
              <>
                <h2>Регистрация</h2>
                <form onSubmit={handleRegister}>
                  <input
                    type="text"
                    placeholder="Логин"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />
                  <input
                    type="password"
                    placeholder="Пароль"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <input
                    type="number"
                    placeholder="Возраст"
                    value={userAge}
                    onChange={(e) => setUserAge(e.target.value)}
                    required
                  />
                  <button type="submit" disabled={loading}>
                    {loading ? 'Загрузка...' : 'Зарегистрироваться'}
                  </button>
                </form>
              </>
            ) : (
              <>
                <h2>Вход</h2>
                <form onSubmit={handleLogin}>
                  <input
                    type="text"
                    placeholder="Логин"
                    value={loginUsername}
                    onChange={(e) => setLoginUsername(e.target.value)}
                    required
                  />
                  <input
                    type="password"
                    placeholder="Пароль"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    required
                  />
                  <button type="submit" disabled={loading}>
                    {loading ? 'Вход...' : 'Войти'}
                  </button>
                </form>
              </>
            )}
            {message && (
              <div className={isError ? styles.error : styles.success}>
                {message}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}
