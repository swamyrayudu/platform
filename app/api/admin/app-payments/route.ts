// ============================================================
// app/api/admin/app-payments/route.ts — Payments in the apps (admin)
// ============================================================
//   GET    { enabled }
//   PATCH  { enabled } switch payments in both Android apps on or off
// The website is not affected. See lib/app-payments-setting.ts.
// ============================================================

import { NextResponse } from 'next/server'
import { requireAdmin } from '@/lib/auth/session'
import { isAppPaymentsEnabled, setAppPaymentsEnabled } from '@/lib/app-payments-setting'

const NO_STORE = { 'Cache-Control': 'private, no-store' }

export const GET = requireAdmin(async () => {
  try {
    return NextResponse.json({ success: true, enabled: await isAppPaymentsEnabled() }, { headers: NO_STORE })
  } catch (error) {
    console.error('[AppPayments] load failed:', error)
    return NextResponse.json({ success: false, error: 'Could not load the payments setting.' }, { status: 500 })
  }
})

export const PATCH = requireAdmin(async (request) => {
  try {
    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>
    if (typeof body.enabled !== 'boolean') {
      return NextResponse.json({ success: false, error: 'Payments must be on or off.' }, { status: 400 })
    }
    await setAppPaymentsEnabled(body.enabled)
    return NextResponse.json({ success: true, enabled: body.enabled }, { headers: NO_STORE })
  } catch (error) {
    console.error('[AppPayments] save failed:', error)
    return NextResponse.json({ success: false, error: 'Could not save the payments setting.' }, { status: 500 })
  }
})
