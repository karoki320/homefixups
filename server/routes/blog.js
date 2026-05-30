const router = require('express').Router()
const { query } = require('../config/db')
const { protect, staffOrAdmin } = require('../middleware/auth')

router.get('/', async (req, res) => {
  const { page = 1, limit = 10, category } = req.query
  const conditions = ['is_published = true']
  const params = []
  let i = 1
  if (category) { conditions.push(`category = $${i++}`); params.push(category) }
  const { rows } = await query(
    `SELECT b.*, u.name as author_name FROM blog_posts b LEFT JOIN users u ON b.author_id = u.id WHERE ${conditions.join(' AND ')} ORDER BY published_at DESC LIMIT $${i++} OFFSET $${i}`,
    [...params, limit, (page - 1) * limit]
  )
  res.json(rows)
})

router.get('/:slug', async (req, res) => {
  const { rows } = await query(
    `SELECT b.*, u.name as author_name FROM blog_posts b LEFT JOIN users u ON b.author_id = u.id WHERE b.slug = $1`,
    [req.params.slug]
  )
  if (!rows[0]) return res.status(404).json({ message: 'Post not found' })
  await query('UPDATE blog_posts SET view_count = view_count + 1 WHERE id = $1', [rows[0].id])
  res.json(rows[0])
})

router.post('/', protect, staffOrAdmin, async (req, res) => {
  const { title, slug, excerpt, body, cover_image, category, tags, is_published } = req.body
  const { rows } = await query(
    `INSERT INTO blog_posts (title,slug,excerpt,body,author_id,cover_image,category,tags,is_published,published_at)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING *`,
    [title, slug, excerpt, body, req.user.id, cover_image, category, tags, is_published, is_published ? new Date() : null]
  )
  res.status(201).json(rows[0])
})

router.patch('/:id', protect, staffOrAdmin, async (req, res) => {
  const { title, slug, excerpt, body, cover_image, category, tags, is_published } = req.body
  const { rows } = await query(
    `UPDATE blog_posts SET title=COALESCE($1,title), slug=COALESCE($2,slug), excerpt=COALESCE($3,excerpt), body=COALESCE($4,body),
     cover_image=COALESCE($5,cover_image), category=COALESCE($6,category), tags=COALESCE($7,tags),
     is_published=COALESCE($8,is_published), published_at=CASE WHEN $8 = true AND published_at IS NULL THEN NOW() ELSE published_at END,
     updated_at=NOW() WHERE id=$9 RETURNING *`,
    [title, slug, excerpt, body, cover_image, category, tags, is_published, req.params.id]
  )
  res.json(rows[0])
})

router.delete('/:id', protect, staffOrAdmin, async (req, res) => {
  await query('DELETE FROM blog_posts WHERE id = $1', [req.params.id])
  res.json({ message: 'Post deleted' })
})

module.exports = router
