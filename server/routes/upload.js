const router = require('express').Router()
const multer = require('multer')
const cloudinary = require('cloudinary').v2
const { protect, staffOrAdmin } = require('../middleware/auth')

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } })

router.post('/image', protect, staffOrAdmin, upload.single('image'), async (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file provided' })
  try {
    const result = await new Promise((resolve, reject) => {
      cloudinary.uploader.upload_stream(
        { folder: 'homefixups', transformation: [{ quality: 'auto', fetch_format: 'auto' }] },
        (error, result) => error ? reject(error) : resolve(result)
      ).end(req.file.buffer)
    })
    res.json({ url: result.secure_url, public_id: result.public_id })
  } catch (err) {
    res.status(500).json({ message: 'Image upload failed', error: err.message })
  }
})

router.post('/images', protect, staffOrAdmin, upload.array('images', 10), async (req, res) => {
  if (!req.files?.length) return res.status(400).json({ message: 'No files provided' })
  try {
    const uploads = await Promise.all(req.files.map(file =>
      new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream({ folder: 'homefixups' }, (err, r) => err ? reject(err) : resolve(r)).end(file.buffer)
      })
    ))
    res.json(uploads.map(r => ({ url: r.secure_url, public_id: r.public_id })))
  } catch (err) {
    res.status(500).json({ message: 'Upload failed', error: err.message })
  }
})

module.exports = router
