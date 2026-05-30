// M-Pesa STK Push removed — using manual payment flow.
// Customers pay via M-Pesa Paybill and paste their confirmation code.
import { NextResponse } from 'next/server'
export async function POST() {
  return NextResponse.json({ error: 'Not in use' }, { status: 404 })
}
