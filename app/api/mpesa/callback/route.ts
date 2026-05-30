// M-Pesa callback removed — using manual payment flow.
import { NextResponse } from 'next/server'
export async function POST() {
  return NextResponse.json({ ResultCode: 0, ResultDesc: 'Not in use' })
}
