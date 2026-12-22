require('dotenv').config()
const express = require("express")
const cors = require("cors")
const path = require("path")
const{Pool} = require("pg")
const bcrypt = require("bcrypt")
const jwt = require('jsonwebtoken')


const app = express()
app.use(express.json())
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

const PORT = 3000
const pool = new Pool({
    user:process.env.DB_USER,
    host:process.env.DB_HOST,
    database:process.env.DB_NAME,
    password:process.env.DB_PASSWORD,
    port:process.env.DB_PORT,
    connectionTimeoutMillis: 3000,
})

app.get('/api/main', async (req, res)=>{
    try{
        const result = await pool.query('SELECT * FROM photos')
        res.json(result.rows)
    }catch(error){
        res.status(500).json({error:`Server error ${error.message}`})
    }
})

app.get('/api/menu', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, title, price, description FROM menu_items ORDER BY id'
    )
    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ error: `Server error ${error.message}` })
  }
})

app.get('/api/packages', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, title, items, price, price_unit, image_url FROM packages ORDER BY id'
    )
    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ error: `Server error ${error.message}` })
  }
})


app.post('/api/bookings', async (req, res) => {
  const { name = '', phone = '', guests = '', date = '', time = '' } = req.body

  try {
    const result = await pool.query(
      'INSERT INTO bookings (customer_name, phone, guests_count, booking_date, booking_time) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [name.trim(), phone.trim(), guests.trim(), date.trim(), time.trim()]
    )

    res.status(201).json({
      message: 'Столик успешно забронирован!',
      booking: result.rows[0],
    })
  } catch (error) {
    res.status(500).json({ error: `Ошибка БД: ${error.message}` })
  }
})

app.get('/api/recipes', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, title, description, author, image_url FROM recipes ORDER BY id'
    )
    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ error: `Server error: ${error.message}` })
  }
})

app.get('/api/promo-dishes', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, title, price, discount, image_url FROM promo_dishes ORDER BY id ASC'
    )
    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ error: `Server error: ${error.message}` })
  }
})

app.get('/api/testimonials', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, review_text, author_name FROM testimonials ORDER BY id'
    )
    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ error: `Server error: ${error.message}` })
  }
})

app.get('/api/main-courses', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, title, price, description FROM main_courses ORDER BY id'
    )
    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ error: `Server error: ${error.message}` })
  }
})

app.get('/api/exotic-biryanis', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, title, price, description FROM exotic_biryanis ORDER BY id'
    )
    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ error: `Server error: ${error.message}` })
  }
})

app.get('/api/desserts', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, title, price, description FROM desserts ORDER BY id'
    )
    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ error: `Server error: ${error.message}` })
  }
})


app.post('/api/contacts', async (req, res) => {
  const { name, email, phone, subject, message } = req.body

  if (!name || !email || !phone || !subject || !message) {
    return res.status(400).json({ error: 'Заполните все поля формы' })
  }

  try {
    const result = await pool.query(
      `INSERT INTO contacts (name, email, phone, subject, message)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, name, email, created_at`,
      [name.trim(), email.trim(), phone.trim(), subject.trim(), message.trim()]
    )

    res.status(201).json({
      message: 'Сообщение успешно отправлено!',
      contact: result.rows[0],
    })
  } catch (error) {
    res.status(500).json({ error: `Ошибка БД: ${error.message}` })
  }
})

const JWT_SECRET = process.env.JWT_SECRET || process.env.DB_SECRET || 'secret-key'

app.post('/api/auth/register', async (req, res) => {
  const { name_user, password, age_user } = req.body

  if (!name_user || !password || !age_user) {
    return res.status(400).json({ error: 'Заполните все поля' })
  }

  try {
    const existing = await pool.query(
      'SELECT id FROM site_users WHERE name_user = $1',
      [name_user.trim()]
    )

    if (existing.rows.length > 0) {
      return res.status(400).json({ error: 'Пользователь уже существует' })
    }

    const hashedPassword = await bcrypt.hash(password, 10)
    const result = await pool.query(
      'INSERT INTO site_users (name_user, password, age_user, role) VALUES ($1, $2, $3, $4) RETURNING id, name_user, role',
      [name_user.trim(), hashedPassword, parseInt(age_user) || 0, 'user']
    )

    res.status(201).json({
      message: 'Регистрация успешна!',
      user: result.rows[0],
    })
  } catch (error) {
    res.status(500).json({ error: `Ошибка сервера: ${error.message}` })
  }
})

app.post('/api/auth/login', async (req, res) => {
  const { name_user, password } = req.body

  if (!name_user || !password) {
    return res.status(400).json({ error: 'Введите логин и пароль' })
  }

  try {
    const result = await pool.query(
      'SELECT id, name_user, password, role FROM site_users WHERE name_user = $1',
      [name_user.trim()]
    )

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Неверный логин или пароль' })
    }

    const user = result.rows[0]
    const valid = await bcrypt.compare(password, user.password)

    if (!valid) {
      return res.status(401).json({ error: 'Неверный логин или пароль' })
    }

    const token = jwt.sign(
      { id: user.id, name_user: user.name_user, role: user.role },
      JWT_SECRET,
      { expiresIn: '24h' }
    )

    res.json({
      message: 'Вход успешен!',
      user: {
        id: user.id,
        name_user: user.name_user,
        role: user.role,
      },
      token,
    })
  } catch (error) {
    res.status(500).json({ error: `Ошибка сервера: ${error.message}` })
  }
})

app.listen(PORT, () =>{
   console.log(`Server running on port ${PORT}`)

})