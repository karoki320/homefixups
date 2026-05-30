const router = require('express').Router()
const axios = require('axios')
const { query } = require('../config/db')
const { protect } = require('../middleware/auth')

// Get M-Pesa OAuth token
const getMpesaToken = async () => {
  const auth = Buffer.from(`${process.env.MPESA_CONSUMER_KEY}:${process.env.MPESA_CONSUMER_SECRET}`).toString('base64')
  const { data } = await axios.get('https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials', {
    headers: { Authorization: `Basic ${auth}` }
  })
  return data.access_token
}

// POST /api/payments/mpesa/stk-push
router.post('/mpesa/stk-push', protect, async (req, res) => {
  const { phone, amount, order_id } = req.body
  const cleanPhone = phone.replace(/^0/, '254').replace(/\D/g, '')
  const timestamp = new Date().toISOString().replace(/[-:.TZ]/g, '').slice(0, 14)
  const password = Buffer.from(`${process.env.MPESA_SHORTCODE}${process.env.MPESA_PASSKEY}${timestamp}`).toString('base64')

  try {
    const token = await getMpesaToken()
    const { data } = await axios.post(
      'https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest',
      {
        BusinessShortCode: process.env.MPESA_SHORTCODE,
        Password: password,
        Timestamp: timestamp,
        TransactionType: 'CustomerPayBillOnline',
        Amount: Math.ceil(amount),
        PartyA: cleanPhone,
        PartyB: process.env.MPESA_SHORTCODE,
        PhoneNumber: cleanPhone,
        CallBackURL: process.env.MPESA_CALLBACK_URL,
        AccountReference: order_id || 'HomefixupsHardware',
        TransactionDesc: 'Homefixups Hardware Payment',
      },
      { headers: { Authorization: `Bearer ${token}` } }
    )

    // Save transaction
    await query(
      'INSERT INTO payment_transactions (order_id, provider, transaction_ref, amount, status, metadata) VALUES ($1,$2,$3,$4,$5,$6)',
      [order_id, 'mpesa', data.CheckoutRequestID, amount, 'pending', JSON.stringify(data)]
    )

    res.json({ success: true, checkout_request_id: data.CheckoutRequestID, message: 'STK Push sent. Check your phone.' })
  } catch (err) {
    console.error('M-Pesa error:', err.response?.data || err.message)
    res.status(500).json({ message: 'M-Pesa payment failed', error: err.response?.data })
  }
})

// POST /api/payments/mpesa/callback - Safaricom callback
router.post('/mpesa/callback', async (req, res) => {
  const callback = req.body?.Body?.stkCallback
  if (!callback) return res.json({ ResultCode: 0, ResultDesc: 'Accepted' })

  const { CheckoutRequestID, ResultCode, CallbackMetadata } = callback
  const status = ResultCode === 0 ? 'success' : 'failed'

  try {
    // Find transaction and update
    const txRes = await query('UPDATE payment_transactions SET status = $1, metadata = $2 WHERE transaction_ref = $3 RETURNING order_id', [status, JSON.stringify(callback), CheckoutRequestID])
    if (status === 'success' && txRes.rows[0]) {
      await query('UPDATE orders SET payment_status = $1, status = $2, updated_at = NOW() WHERE id = $3', ['paid', 'confirmed', txRes.rows[0].order_id])
    }
  } catch (err) {
    console.error('Callback processing error:', err)
  }
  res.json({ ResultCode: 0, ResultDesc: 'Accepted' })
})

// GET /api/payments/status/:checkoutRequestId
router.get('/status/:ref', protect, async (req, res) => {
  try {
    const { rows } = await query('SELECT * FROM payment_transactions WHERE transaction_ref = $1', [req.params.ref])
    res.json(rows[0] || { status: 'not_found' })
  } catch {
    res.status(500).json({ message: 'Failed to check status' })
  }
})

module.exports = router
