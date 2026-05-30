const router = require('express').Router()
const { query } = require('../config/db')
const { protect, adminOnly, staffOrAdmin } = require('../middleware/auth')

// GET /api/products - list with filters, pagination
router.get('/', async (req, res) => {
  const { category, search, featured, new: isNew, page = 1, limit = 20, sort = 'created_at', order = 'DESC', min_price, max_price } = req.query
  const offset = (page - 1) * limit
  const conditions = ['p.is_active = true']
  const params = []
  let i = 1

  if (category) { conditions.push(`c.slug = $${i++}`); params.push(category) }
  if (featured === 'true') { conditions.push(`p.is_featured = true`) }
  if (isNew === 'true') { conditions.push(`p.is_new = true`) }
  if (search) { conditions.push(`(p.name ILIKE $${i++} OR p.description ILIKE $${i-1})`); params.push(`%${search}%`) }
  if (min_price) { conditions.push(`p.price >= $${i++}`); params.push(min_price) }
  if (max_price) { conditions.push(`p.price <= $${i++}`); params.push(max_price) }

  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : ''
  const sortMap = { price_asc: 'p.price ASC', price_desc: 'p.price DESC', rating: 'COALESCE(pr.avg_rating,0) DESC', newest: 'p.created_at DESC' }
  const orderBy = sortMap[sort] || `p.created_at DESC`

  try {
    const { rows } = await query(`
      SELECT p.*, c.name as category_name, c.slug as category_slug,
             COALESCE(pr.avg_rating, 0) as rating, COALESCE(pr.review_count, 0) as review_count
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      LEFT JOIN product_ratings pr ON p.id = pr.product_id
      ${where}
      ORDER BY ${orderBy}
      LIMIT $${i++} OFFSET $${i}
    `, [...params, limit, offset])

    const countResult = await query(`SELECT COUNT(*) FROM products p LEFT JOIN categories c ON p.category_id = c.id ${where}`, params)
    const total = parseInt(countResult.rows[0].count)

    res.json({ products: rows, total, page: +page, pages: Math.ceil(total / limit) })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Failed to fetch products' })
  }
})

// GET /api/products/:id
router.get('/:id', async (req, res) => {
  try {
    const { rows } = await query(`
      SELECT p.*, c.name as category_name, c.slug as category_slug,
             COALESCE(pr.avg_rating, 0) as rating, COALESCE(pr.review_count, 0) as review_count
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      LEFT JOIN product_ratings pr ON p.id = pr.product_id
      WHERE p.id = $1 OR p.slug = $1
    `, [req.params.id])
    if (!rows[0]) return res.status(404).json({ message: 'Product not found' })
    res.json(rows[0])
  } catch {
    res.status(500).json({ message: 'Failed to fetch product' })
  }
})

// POST /api/products - admin create
router.post('/', protect, staffOrAdmin, async (req, res) => {
  const { name, slug, description, category_id, price, original_price, sku, stock, images, specifications, features, tags, is_featured, is_new, weight, dimensions } = req.body
  try {
    const { rows } = await query(
      `INSERT INTO products (name, slug, description, category_id, price, original_price, sku, stock, images, specifications, features, tags, is_featured, is_new, weight, dimensions)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16) RETURNING *`,
      [name, slug, description, category_id, price, original_price, sku, stock,
       JSON.stringify(images || []), JSON.stringify(specifications || {}),
       JSON.stringify(features || []), tags, is_featured, is_new, weight, JSON.stringify(dimensions)]
    )
    res.status(201).json(rows[0])
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Failed to create product' })
  }
})

// PATCH /api/products/:id - admin update
router.patch('/:id', protect, staffOrAdmin, async (req, res) => {
  const fields = ['name','slug','description','category_id','price','original_price','sku','stock','images','specifications','features','tags','is_featured','is_new','is_active','weight','dimensions']
  const updates = []
  const values = []
  let i = 1
  for (const f of fields) {
    if (req.body[f] !== undefined) {
      updates.push(`${f} = $${i++}`)
      values.push(['images','specifications','features','dimensions'].includes(f) ? JSON.stringify(req.body[f]) : req.body[f])
    }
  }
  if (!updates.length) return res.status(400).json({ message: 'No fields to update' })
  updates.push(`updated_at = NOW()`)
  values.push(req.params.id)

  try {
    const { rows } = await query(`UPDATE products SET ${updates.join(',')} WHERE id = $${i} RETURNING *`, values)
    if (!rows[0]) return res.status(404).json({ message: 'Product not found' })
    res.json(rows[0])
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Failed to update product' })
  }
})

// DELETE /api/products/:id - admin soft-delete
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    await query('UPDATE products SET is_active = false, updated_at = NOW() WHERE id = $1', [req.params.id])
    res.json({ message: 'Product deactivated' })
  } catch {
    res.status(500).json({ message: 'Failed to delete product' })
  }
})

module.exports = router
