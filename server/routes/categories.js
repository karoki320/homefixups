const router = require('express').Router()
const { query } = require('../config/db')
const { protect, staffOrAdmin } = require('../middleware/auth')

router.get('/', async (req, res) => {
  const { rows } = await query('SELECT * FROM categories WHERE is_active = true ORDER BY sort_order, name')
  res.json(rows)
})

router.post('/', protect, staffOrAdmin, async (req, res) => {
  const { name, slug, description, image_url, parent_id, sort_order } = req.body
  const { rows } = await query(
    'INSERT INTO categories (name,slug,description,image_url,parent_id,sort_order) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *',
    [name, slug, description, image_url, parent_id, sort_order || 0]
  )
  res.status(201).json(rows[0])
})

router.patch('/:id', protect, staffOrAdmin, async (req, res) => {
  const { name, slug, description, image_url, is_active, sort_order } = req.body
  const { rows } = await query(
    'UPDATE categories SET name=COALESCE($1,name),slug=COALESCE($2,slug),description=COALESCE($3,description),image_url=COALESCE($4,image_url),is_active=COALESCE($5,is_active),sort_order=COALESCE($6,sort_order) WHERE id=$7 RETURNING *',
    [name, slug, description, image_url, is_active, sort_order, req.params.id]
  )
  res.json(rows[0])
})

module.exports = router
