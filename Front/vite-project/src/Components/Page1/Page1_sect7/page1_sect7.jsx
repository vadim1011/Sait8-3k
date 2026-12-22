import { useState } from 'react'
import api from '../../../api/axios.js'
import css from './page1_sect7.module.scss'

const empty = {
  name: '',
  phone: '',
  guests: '',
  date: '',
  time: '',
}

export default function Page1_sect7() {
  const [form, setForm] = useState(empty)
  const [sending, setSending] = useState(false)
  const [reply, setReply] = useState('')
  const [failed, setFailed] = useState(false)

  const patch = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
  }

  const send = async (event) => {
    event.preventDefault()
    setReply('')
    setFailed(false)
    setSending(true)

    try {
      const res = await api.post('/api/bookings', form)
      setReply(res.data.message || 'Столик успешно забронирован!')
      setForm(empty)
    } catch (err) {
      setReply(err.response?.data?.error || 'Ошибка отправки бронирования')
      setFailed(true)
    } finally {
      setSending(false)
    }
  }

  return (
    <section className={css.reserve}>
      <div className={css.area}>
        <div className={css.pitch}>
          <h3>Reservation</h3>
          <h2>
            Fell Happiness by Making
            <br />a Reservation
          </h2>
          <p>
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
            quae ab illo inventore veritatis et quasi architectoerror sit
            voluptatem accusantium doloremque laudantium ab illo inventore
            veritatis et quasi
          </p>
        </div>

        <form className={css.card} onSubmit={send}>
          <h2>Book Table</h2>
          <div className={css.inputs}>
            <input
              type="text"
              placeholder="Name"
              value={form.name}
              onChange={patch('name')}
            />
            <div className={css.pair}>
              <input
                type="text"
                placeholder="Phone Number"
                value={form.phone}
                onChange={patch('phone')}
              />
              <input
                type="text"
                placeholder="2 Person"
                value={form.guests}
                onChange={patch('guests')}
              />
            </div>
            <div className={css.pair}>
              <input
                type="text"
                placeholder="21/07/2024"
                value={form.date}
                onChange={patch('date')}
              />
              <input
                type="text"
                placeholder="19.00 PM"
                value={form.time}
                onChange={patch('time')}
              />
            </div>
          </div>

          <button type="submit" className={css.submit} disabled={sending}>
            {sending ? 'SENDING...' : 'BOOK NOW'}
          </button>

          {reply && (
            <p className={failed ? css.bad : css.done}>{reply}</p>
          )}
        </form>
      </div>
    </section>
  )
}
