// ============================================================
// lib/auth/free-app-access.ts — Full access for the free Android app
// ============================================================
// The free RSD Education app (the rsd-free-app folder) sells nothing: every
// feature in it is open to every signed-in user. It marks each request with
// the header below, and validateSession() then treats the user as having full
// access for that request only. Nothing is written to the database.
//
// Only app sessions (ANDROID / IOS) honour the header, so a website session
// cannot unlock Pro by adding it. The paid app does not send it, so the
// website and the paid app keep their Pro limits.
// ============================================================

import type { DbSession, DbUser } from './types'

export const FREE_APP_HEADER = 'x-rsd-app'
export const FREE_APP_VALUE = 'free'

/** True when the request comes from the free app over an app session. */
export function isFreeAppRequest(request: Request, session: Pick<DbSession, 'platform'>): boolean {
  if (session.platform === 'WEB') return false
  return request.headers.get(FREE_APP_HEADER)?.trim().toLowerCase() === FREE_APP_VALUE
}

/** A copy of the user with full access for this request (see effectiveSubscription). */
export function withFreeAppAccess(user: DbUser): DbUser {
  return { ...user, free_app_access: true }
}
