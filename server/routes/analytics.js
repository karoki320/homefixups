const router = require('express').Router()
const { query } = require('../config/db')
const { protect, staffOrAdmin } = require('../middleware/auth')

// GET /api/analytics/overview
router.get('/overview', protect, staffOrAdmin, async (req, res) => {
  try {
    const [revenue, orders, customers, products] = await Promise.all([
      query(`SELECT COALESCE(SUM(total),0) as total, COALESCE(SUM(CASE WHEN created_at >= NOW()-INTERVAL '30 days' THEN total END),0) as last_30d FROM orders WHERE payment_status='paid'`),
      query(`SELECT COUNT(*) as total, COUNT(CASE WHEN created_at >= NOW()-INTERVAL '30 days' THEN 1 END) as last_30d FROM orders`),
      query(`SELECT COUNT(*) as total, COUNT(CASE WHEN created_at >= NOW()-INTERVAL '30 days' THEN 1 END) as last_30d FROM users WHERE role='customer'`),
      query(`SELECT COUNT(*) as total, COUNT(CASE WHEN stock <= low_stock_threshold THEN 1 END) as low_stock FROM products WHERE is_active=true`),
    ])
    res.json({
      revenue: revenue.rows[0],
      orders: orders.rows[0],
      customers: customers.rows[0],
      products: products.rows[0],
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Failed to fetch analytics' })
  }
})

// GET /api/analytics/sales-chart?period=30
router.get('/sales-chart', protect, staffOrAdmin, async (req, res) => {
  const days = parseInt(req.query.period || 30)
  try {
    const { rows } = await query(`
      SELECT DATE(created_at) as date, COUNT(*) as orders, COALESCE(SUM(total),0) as revenue
      FROM orders
      WHERE created_at >= NOW() - INTERVAL '${days} days'
      GROUP BY DATE(created_at)
      ORDER BY date ASC
    `)
    res.json(rows)
  } catch {
    res.status(500).json({ message: 'Failed to fetch chart data' })
  }
})

// GET /api/analytics/top-products
router.get('/top-products', protect, staffOrAdmin, async (req, res) => {
  try {
    const { rows } = await query(`
      SELECT p.id, p.name, p.sku, p.price,
             SUM(oi.quantity) as units_sold, SUM(oi.total_price) as revenue
      FROM order_items oi
      JOIN products p ON oi.product_id = p.id
      JOIN orders o ON oi.order_id = o.id
      WHERE o.payment_status = 'paid'
      GROUP BY p.id, p.name, p.sku, p.price
      ORDER BY revenue DESC LIMIT 10
    `)
    res.json(rows)
  } catch {
    res.status(500).json({ message: 'Failed to fetch top products' })
  }
})

// GET /api/analytics/recent-orders
router.get('/recent-orders', protect, staffOrAdmin, async (req, res) => {
  const { rows } = await query(`
    SELECT o.order_number, o.total, o.status, o.payment_status, o.created_at, u.name as customer_name
    FROM orders o LEFT JOIN users u ON o.user_id = u.id
    ORDER BY o.created_at DESC LIMIT 5
  `)
  res.json(rows)
})

module.exports = router
