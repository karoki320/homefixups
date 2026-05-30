require('dotenv').config()
const bcrypt = require('bcryptjs')
const { pool, query } = require('./db')

async function seed() {
  const client = await pool.connect()
  try {
    // Create admin user
    const hash = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'Admin@123!', 12)
    await client.query(`
      INSERT INTO users (name, email, password_hash, role, is_verified)
      VALUES ('Admin', $1, $2, 'admin', true)
      ON CONFLICT (email) DO NOTHING
    `, [process.env.ADMIN_EMAIL || 'admin@homefixups.co.ke', hash])

    // Seed categories
    const cats = [
      { name: 'Bathroom Accessories', slug: 'bathroom', description: 'Modern bathroom fittings and accessories' },
      { name: 'Kitchen Sinks', slug: 'kitchen', description: 'Premium stainless and ceramic kitchen sinks' },
      { name: 'Shower Systems', slug: 'shower', description: 'Complete shower solutions and digital mixers' },
      { name: 'Taps & Mixers', slug: 'taps', description: 'Single & double lever taps and digital mixers' },
      { name: 'Toilets & Bidets', slug: 'toilets', description: 'Wall-hung, floor-mounted and smart toilets' },
      { name: 'Hardware Accessories', slug: 'accessories', description: 'General hardware fittings and accessories' },
    ]
    for (const cat of cats) {
      await client.query(
        'INSERT INTO categories (name, slug, description) VALUES ($1,$2,$3) ON CONFLICT (slug) DO NOTHING',
        [cat.name, cat.slug, cat.description]
      )
    }

    console.log('✅ Seed data inserted')
  } catch (err) {
    console.error('❌ Seed failed:', err)
  } finally {
    client.release()
    await pool.end()
  }
}

seed()
