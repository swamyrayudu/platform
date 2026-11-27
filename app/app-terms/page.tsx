// The app's Terms of Service now live at /terms; this old address forwards there.
import { permanentRedirect } from 'next/navigation'

export default function AppTermsRedirect() {
  permanentRedirect('/terms')
}
