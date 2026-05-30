const jwt = require('jsonwebtoken')
const { query } = require('../config/db')

const protect = async (req, res, next) => {
  const auth = req.headers.authorization
  if (!auth || !auth.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Not authenticated' })
  }
  const token = auth.split(' ')[1]
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const { rows } = await query('SELECT id, name, email, role, phone FROM users WHERE id = $1', [decoded.id])
    if (!rows[0]) return res.status(401).json({ message: 'User not found' })
    req.user = rows[0]
    next()
  } catch {
    return res.status(401).json({ message: 'Invalid or expired token' })
  }
}

const adminOnly = (req, res, next) => {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access required' })
  }
  next()
}

const staffOrAdmin = (req, res, next) => {
  if (!req.user || !['admin', 'staff'].includes(req.user.role)) {
    return res.status(403).json({ message: 'Staff access required' })
  }
  next()
}

module.exports = { protect, adminOnly, staffOrAdmin }
