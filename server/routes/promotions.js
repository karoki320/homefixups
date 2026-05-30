const router = require('express').Router()
const { query } = require('../config/db')
const { protect, staffOrAdmin } = require('../middleware/auth')

router.get('/', protect, staffOrAdmin, async (req, res) => {
  const { rows } = await query('SELECT * FROM promotions ORDER BY created_at DESC')
  res.json(rows)
})

router.post('/validate', protect, async (req, res) => {
  const { code, order_amount } = req.body
  const { rows } = await query(
    `SELECT * FROM promotions WHERE code = $1 AND is_active = true AND (expires_at IS NULL OR expires_at > NOW()) AND (max_uses IS NULL OR used_count < max_uses)`,
    [code.toUpperCase()]
  )
  if (!rows[0]) return res.status(404).json({ message: 'Invalid or expired coupon code' })
  const promo = rows[0]
  if (order_amount < promo.min_order_amount) {
    return res.status(400).json({ message: `Minimum order amount is KSh ${promo.min_order_amount.toLocaleString()}` })
  }
  let discount = 0
  if (promo.type === 'percentage') discount = (order_amount * promo.value) / 100
  else if (promo.type === 'fixed') discount = promo.value
  res.json({ valid: true, promo, discount: Math.min(discount, order_amount) })
})

router.post('/', protect, staffOrAdmin, async (req, res) => {
  const { code, name, type, value, min_order_amount, max_uses, starts_at, expires_at } = req.body
  const { rows } = await query(
    'INSERT INTO promotions (code,name,type,value,min_order_amount,max_uses,starts_at,expires_at) VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *',
    [code?.toUpperCase(), name, type, value, min_order_amount || 0, max_uses, starts_at, expires_at]
  )
  res.status(201).json(rows[0])
})

router.patch('/:id', protect, staffOrAdmin, async (req, res) => {
  const { is_active, name, value, expires_at } = req.body
  const { rows } = await query(
    'UPDATE promotions SET is_active=COALESCE($1,is_active), name=COALESCE($2,name), value=COALESCE($3,value), expires_at=COALESCE($4,expires_at) WHERE id=$5 RETURNING *',
    [is_active, name, value, expires_at, req.params.id]
  )
  res.json(rows[0])
})

router.delete('/:id', protect, staffOrAdmin, async (req, res) => {
  await query('DELETE FROM promotions WHERE id = $1', [req.params.id])
  res.json({ message: 'Promotion deleted' })
})

module.exports = router
