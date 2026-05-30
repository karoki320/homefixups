const router = require('express').Router()
const { query } = require('../config/db')
const { protect, adminOnly, staffOrAdmin } = require('../middleware/auth')

// GET /api/customers - admin list
router.get('/', protect, staffOrAdmin, async (req, res) => {
  const { page = 1, limit = 20, search } = req.query
  const offset = (page - 1) * limit
  const params = ['customer']
  let i = 2
  const conditions = [`role = $1`]
  if (search) { conditions.push(`(name ILIKE $${i++} OR email ILIKE $${i-1})`); params.push(`%${search}%`) }

  const { rows } = await query(`
    SELECT u.id, u.name, u.email, u.phone, u.created_at,
           COUNT(o.id) as order_count, COALESCE(SUM(o.total),0) as total_spent
    FROM users u
    LEFT JOIN orders o ON u.id = o.user_id
    WHERE ${conditions.join(' AND ')}
    GROUP BY u.id ORDER BY u.created_at DESC LIMIT $${i} OFFSET $${i+1}
  `, [...params, limit, offset])
  const countRes = await query(`SELECT COUNT(*) FROM users WHERE ${conditions.join(' AND ')}`, params.slice(0,-0))
  res.json({ customers: rows, total: parseInt(countRes.rows[0].count) })
})

// GET /api/customers/:id - customer detail
router.get('/:id', protect, staffOrAdmin, async (req, res) => {
  const { rows } = await query('SELECT id, name, email, phone, created_at, is_verified FROM users WHERE id = $1', [req.params.id])
  if (!rows[0]) return res.status(404).json({ message: 'Customer not found' })
  const orders = await query('SELECT * FROM orders WHERE user_id = $1 ORDER BY created_at DESC LIMIT 10', [req.params.id])
  res.json({ ...rows[0], orders: orders.rows })
})

module.exports = router
