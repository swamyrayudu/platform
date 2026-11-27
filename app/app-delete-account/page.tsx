// ============================================================
// app/app-delete-account/page.tsx — Account deletion for the free app (public)
// ============================================================
// The page the free Android app's deletion info (/app-account-deletion) sends
// people to. Same panel as /delete-account, without the payment text: the
// free app sells nothing. Not a protected route, so a signed-out visitor can
// read it and sign in from here.
// ============================================================

import type { Metadata } from 'next'
import DeleteAccountPanel from '../delete-account/DeleteAccountPanel'

export const metadata: Metadata = {
  title: 'Delete your account — RSD Education app',
  description: 'Permanently delete your RSD Education app account and the data attached to it.',
}

export default function AppDeleteAccountPage() {
  return <DeleteAccountPanel variant="app" />
}
