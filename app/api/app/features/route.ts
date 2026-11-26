// ============================================================
// app/api/app/features/route.ts — App feature switches (public)
// ============================================================
// GET → { payments: boolean }
// Read by both Android apps on start and when they return to the front
// (mobile/services/app-features.ts). No sign-in needed. Set at
// /admin/app-updates (lib/app-payments-setting.ts).
// ============================================================

import { NextResponse } from 'next/server'
import { isAppPaymentsEnabled } from '@/lib/app-payments-setting'

export async function GET() {
  const payments = await isAppPaymentsEnabled()
  // Short cache: a change in admin reaches phones within about a minute.
  return NextResponse.json({ payments }, { headers: { 'Cache-Control': 'public, max-age=60, s-maxage=60' } })
}
