// The app's Privacy Policy now lives at /privacy; this old address forwards there.
import { permanentRedirect } from 'next/navigation'

export default function AppPrivacyRedirect() {
  permanentRedirect('/privacy')
}
