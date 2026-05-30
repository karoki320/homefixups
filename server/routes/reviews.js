const router = require('express').Router()
const { query } = require('../config/db')
const { protect, staffOrAdmin } = require('../middleware/auth')

router.get('/product/:productId', async (req, res) => {
  const { rows } = await query(
    `SELECT r.*, u.name as user_name FROM reviews r LEFT JOIN users u ON r.user_id = u.id WHERE r.product_id = $1 AND r.is_approved = true ORDER BY r.created_at DESC`,
    [req.params.productId]
  )
  res.json(rows)
})

router.post('/', protect, async (req, res) => {
  const { product_id, rating, title, body } = req.body
  const { rows } = await query(
    'INSERT INTO reviews (product_id, user_id, rating, title, body) VALUES ($1,$2,$3,$4,$5) RETURNING *',
    [product_id, req.user.id, rating, title, body]
  )
  // Recalculate avg rating
  await query(`
    INSERT INTO product_ratings (product_id, avg_rating, review_count)
    SELECT product_id, AVG(rating), COUNT(*) FROM reviews WHERE product_id = $1 AND is_approved = true GROUP BY product_id
    ON CONFLICT (product_id) DO UPDATE SET avg_rating = EXCLUDED.avg_rating, review_count = EXCLUDED.review_count
  `, [product_id])
  res.status(201).json(rows[0])
})

router.patch('/:id/approve', protect, staffOrAdmin, async (req, res) => {
  const { rows } = await query('UPDATE reviews SET is_approved = true WHERE id = $1 RETURNING *', [req.params.id])
  res.json(rows[0])
})

module.exports = router
