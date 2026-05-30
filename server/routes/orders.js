const router = require('express').Router()
const { query } = require('../config/db')
const { protect, staffOrAdmin, adminOnly } = require('../middleware/auth')

const generateOrderNumber = () => `HFU-${Date.now().toString().slice(-6)}-${Math.floor(Math.random()*1000).toString().padStart(3,'0')}`

// POST /api/orders - create order
router.post('/', protect, async (req, res) => {
  const { items, shipping_address, payment_method, notes, shipping_fee = 0, discount_amount = 0 } = req.body
  if (!items?.length) return res.status(400).json({ message: 'Order must have items' })

  const client = await require('../config/db').pool.connect()
  try {
    await client.query('BEGIN')

    const subtotal = items.reduce((a, i) => a + i.unit_price * i.quantity, 0)
    const total = subtotal + shipping_fee - discount_amount

    const orderRes = await client.query(
      `INSERT INTO orders (order_number, user_id, status, payment_method, subtotal, shipping_fee, discount_amount, total, shipping_address, notes)
       VALUES ($1,$2,'pending',$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
      [generateOrderNumber(), req.user.id, payment_method, subtotal, shipping_fee, discount_amount, total, JSON.stringify(shipping_address), notes]
    )
    const order = orderRes.rows[0]

    for (const item of items) {
      await client.query(
        `INSERT INTO order_items (order_id, product_id, product_name, product_sku, quantity, unit_price, total_price)
         VALUES ($1,$2,$3,$4,$5,$6,$7)`,
        [order.id, item.product_id, item.product_name, item.product_sku, item.quantity, item.unit_price, item.unit_price * item.quantity]
      )
      // Decrement stock
      await client.query('UPDATE products SET stock = stock - $1 WHERE id = $2 AND stock >= $1', [item.quantity, item.product_id])
    }

    await client.query('COMMIT')
    res.status(201).json(order)
  } catch (err) {
    await client.query('ROLLBACK')
    console.error(err)
    res.status(500).json({ message: 'Failed to create order' })
  } finally {
    client.release()
  }
})

// GET /api/orders - my orders (customer) OR all orders (admin)
router.get('/', protect, async (req, res) => {
  const isAdmin = ['admin','staff'].includes(req.user.role)
  const { status, page = 1, limit = 20, search } = req.query
  const offset = (page - 1) * limit
  const conditions = isAdmin ? [] : ['o.user_id = $1']
  const params = isAdmin ? [] : [req.user.id]
  let i = params.length + 1

  if (status) { conditions.push(`o.status = $${i++}`); params.push(status) }
  if (search && isAdmin) { conditions.push(`(o.order_number ILIKE $${i++} OR u.email ILIKE $${i-1})`); params.push(`%${search}%`) }

  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : ''

  try {
    const { rows } = await query(`
      SELECT o.*, u.name as customer_name, u.email as customer_email, u.phone as customer_phone,
             COUNT(oi.id) as item_count
      FROM orders o
      LEFT JOIN users u ON o.user_id = u.id
      LEFT JOIN order_items oi ON o.id = oi.order_id
      ${where}
      GROUP BY o.id, u.name, u.email, u.phone
      ORDER BY o.created_at DESC
      LIMIT $${i++} OFFSET $${i}
    `, [...params, limit, offset])

    const countRes = await query(`SELECT COUNT(*) FROM orders o LEFT JOIN users u ON o.user_id = u.id ${where}`, params)
    res.json({ orders: rows, total: parseInt(countRes.rows[0].count), page: +page })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Failed to fetch orders' })
  }
})

// GET /api/orders/:id
router.get('/:id', protect, async (req, res) => {
  try {
    const { rows } = await query(
      `SELECT o.*, u.name as customer_name, u.email as customer_email
       FROM orders o LEFT JOIN users u ON o.user_id = u.id
       WHERE o.id = $1 AND (o.user_id = $2 OR $3 = 'admin' OR $3 = 'staff')`,
      [req.params.id, req.user.id, req.user.role]
    )
    if (!rows[0]) return res.status(404).json({ message: 'Order not found' })
    const itemsRes = await query('SELECT * FROM order_items WHERE order_id = $1', [req.params.id])
    res.json({ ...rows[0], items: itemsRes.rows })
  } catch {
    res.status(500).json({ message: 'Failed to fetch order' })
  }
})

// PATCH /api/orders/:id/status - admin update status
router.patch('/:id/status', protect, staffOrAdmin, async (req, res) => {
  const { status, payment_status } = req.body
  const updates = []
  const values = []
  let i = 1
  if (status) { updates.push(`status = $${i++}`); values.push(status) }
  if (payment_status) { updates.push(`payment_status = $${i++}`); values.push(payment_status) }
  if (!updates.length) return res.status(400).json({ message: 'Nothing to update' })
  updates.push(`updated_at = NOW()`)
  values.push(req.params.id)

  try {
    const { rows } = await query(`UPDATE orders SET ${updates.join(',')} WHERE id = $${i} RETURNING *`, values)
    res.json(rows[0])
  } catch {
    res.status(500).json({ message: 'Update failed' })
  }
})

module.exports = router
