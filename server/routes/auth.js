const router = require('express').Router()
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const { body, validationResult } = require('express-validator')
const { query } = require('../config/db')
const { protect } = require('../middleware/auth')

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE || '7d' })

// POST /api/auth/register
router.post('/register',
  [
    body('name').trim().notEmpty().withMessage('Name required'),
    body('email').isEmail().normalizeEmail(),
    body('password').isLength({ min: 8 }).withMessage('Password must be ≥ 8 chars'),
  ],
  async (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() })

    const { name, email, password, phone } = req.body
    try {
      const existing = await query('SELECT id FROM users WHERE email = $1', [email])
      if (existing.rows[0]) return res.status(409).json({ message: 'Email already registered' })

      const hash = await bcrypt.hash(password, 12)
      const { rows } = await query(
        'INSERT INTO users (name, email, password_hash, phone) VALUES ($1,$2,$3,$4) RETURNING id, name, email, role, phone',
        [name, email, hash, phone]
      )
      const user = rows[0]
      res.status(201).json({ token: signToken(user.id), user })
    } catch (err) {
      console.error(err)
      res.status(500).json({ message: 'Registration failed' })
    }
  }
)

// POST /api/auth/login
router.post('/login',
  [body('email').isEmail(), body('password').notEmpty()],
  async (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() })

    const { email, password } = req.body
    try {
      const { rows } = await query('SELECT * FROM users WHERE email = $1', [email.toLowerCase()])
      const user = rows[0]
      if (!user || !(await bcrypt.compare(password, user.password_hash))) {
        return res.status(401).json({ message: 'Invalid email or password' })
      }
      const { password_hash, ...safeUser } = user
      res.json({ token: signToken(user.id), user: safeUser })
    } catch (err) {
      res.status(500).json({ message: 'Login failed' })
    }
  }
)

// GET /api/auth/me
router.get('/me', protect, (req, res) => res.json({ user: req.user }))

// PATCH /api/auth/me - update profile
router.patch('/me', protect, async (req, res) => {
  const { name, phone } = req.body
  try {
    const { rows } = await query(
      'UPDATE users SET name = COALESCE($1, name), phone = COALESCE($2, phone), updated_at = NOW() WHERE id = $3 RETURNING id, name, email, role, phone',
      [name, phone, req.user.id]
    )
    res.json({ user: rows[0] })
  } catch {
    res.status(500).json({ message: 'Update failed' })
  }
})

// POST /api/auth/change-password
router.post('/change-password', protect, async (req, res) => {
  const { currentPassword, newPassword } = req.body
  try {
    const { rows } = await query('SELECT password_hash FROM users WHERE id = $1', [req.user.id])
    if (!rows[0] || !(await bcrypt.compare(currentPassword, rows[0].password_hash))) {
      return res.status(400).json({ message: 'Current password incorrect' })
    }
    const hash = await bcrypt.hash(newPassword, 12)
    await query('UPDATE users SET password_hash = $1, updated_at = NOW() WHERE id = $2', [hash, req.user.id])
    res.json({ message: 'Password updated' })
  } catch {
    res.status(500).json({ message: 'Password change failed' })
  }
})

module.exports = router
