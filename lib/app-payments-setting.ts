// ============================================================
// lib/app-payments-setting.ts — Payments in the apps on/off (SERVER ONLY)
// ============================================================
// The "Payments in the app" switch at /admin/app-updates, stored in
// public.app_settings under 'app_payments' (table from migration
// 20261017130000; no new migration needed).
//
// OFF (the default, also when the row or table is missing):
//   - both Android apps hide every plan, price, "Pro plans" / "Unlock" button
//     and the purchase screen (mobile/services/app-features.ts);
//   - the server refuses to start a purchase from an app: Google Play config
//     reports "not configured" and Razorpay orders from an app session fail.
// The website is never affected. Pro that people already have keeps working
// everywhere, and existing Google Play purchases are still verified (refunds,
// expiry and the app's quiet start-up restore keep working).
// ============================================================

import { supabaseAdmin } from '@/lib/supabase-admin'

const KEY = 'app_payments'

export async function isAppPaymentsEnabled(): Promise<boolean> {
  const { data, error } = await supabaseAdmin.from('app_settings').select('value').eq('key', KEY).maybeSingle()
  if (error || !data) return false
  return (data.value as { enabled?: boolean } | null)?.enabled === true
}

export async function setAppPaymentsEnabled(enabled: boolean): Promise<void> {
  const { error } = await supabaseAdmin.from('app_settings')
    .upsert({ key: KEY, value: { enabled }, updated_at: new Date().toISOString() })
  if (error) throw error
}
