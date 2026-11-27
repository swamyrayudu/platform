// ============================================================
// app/app-account-deletion/page.tsx — Account deletion for the RSD Education app
// ============================================================
// The "delete account" URL for the free Android app's Play Console listing.
// Deletion itself happens in the app or at /app-delete-account (no payment text).
// ============================================================

import type { Metadata } from 'next'
import LegalPage, { type LegalDocument } from '@/app/components/legal/LegalPage'

export const metadata: Metadata = {
  title: 'Delete your account — RSD Education app',
  description: 'How to delete your RSD Education app account and data, what is deleted and what is kept.',
}

const EMAIL = 'rsdeducationplatform@gmail.com'

const english: LegalDocument = {
  title: 'RSD Education app: account and data deletion',
  updated: 'Last updated 27 November 2026',
  intro: [
    'This page explains how to delete your account in the "RSD Education" Android app (by the RSD Education developer), what is deleted, and what is kept. You can delete your account at any time; no reason is needed.',
  ],
  action: { href: '/app-delete-account', label: 'Delete my account' },
  sections: [
    {
      heading: 'How to delete your account',
      items: [
        'In the app: open Profile → Account → Delete account, and confirm twice.',
        'On the web: open rsdeducation.vercel.app/app-delete-account in a browser where you are signed in to RSD Education, type DELETE and press Delete my account permanently.',
        `By email: write to ${EMAIL} from your account's email address with the subject "Delete my account". We delete the account within 7 days and reply when it is done.`,
        'Without the app or a signed-in browser, email us as above. Deletion in the app or on the web happens immediately and cannot be undone.',
      ],
    },
    {
      heading: 'What is deleted',
      items: [
        'Your profile: name, email address, profile picture, study medium and learning goals.',
        'For an email sign-in account we created for you: its stored password hash.',
        'Your practice sessions, answers, scores, weak-topic data and progress.',
        'Your mock test attempts, results and leaderboard entries.',
        'Tests you created in My Tests.',
        'Your question reports, the record of study notes you opened, sign-in sessions, devices and account security log.',
      ],
    },
    {
      heading: 'What is kept, and for how long',
      items: [
        'Backups: deleted data may remain in our database provider\'s routine backups for up to 30 days, until those backups are overwritten.',
        'Records we must keep by law, if any, are kept only as long as the law requires and are no longer linked to your name or email.',
      ],
    },
    {
      heading: 'Deleting some data without deleting your account',
      body: [`To delete only part of your data, for example your practice history, email ${EMAIL} from your account's email address and tell us what to remove. We complete it within 7 days.`],
    },
    {
      heading: 'Questions',
      body: [`For anything about deletion or your data, contact ${EMAIL}. The app's Privacy Policy is at rsdeducation.vercel.app/privacy.`],
    },
  ],
}

const telugu: LegalDocument = {
  title: 'RSD Education యాప్: ఖాతా మరియు డేటా తొలగింపు',
  updated: 'చివరిగా నవీకరించబడింది: 27 నవంబర్ 2026',
  intro: [
    '"RSD Education" ఆండ్రాయిడ్ యాప్‌లో (RSD Education డెవలపర్ ద్వారా) మీ ఖాతాను ఎలా తొలగించాలో, ఏమి తొలగించబడుతుందో, ఏమి ఉంచబడుతుందో ఈ పేజీ వివరిస్తుంది. మీరు ఎప్పుడైనా తొలగించవచ్చు; కారణం చెప్పనవసరం లేదు.',
  ],
  action: { href: '/app-delete-account', label: 'నా ఖాతాను తొలగించు' },
  sections: [
    {
      heading: 'ఖాతాను ఎలా తొలగించాలి',
      items: [
        'యాప్‌లో: ప్రొఫైల్ → Account → Delete account తెరిచి, రెండుసార్లు నిర్ధారించండి.',
        'వెబ్‌లో: RSD Education లో సైన్ ఇన్ అయి ఉన్న బ్రౌజర్‌లో rsdeducation.vercel.app/app-delete-account తెరిచి, DELETE అని టైప్ చేసి Delete my account permanently నొక్కండి.',
        `ఈమెయిల్ ద్వారా: మీ ఖాతా ఈమెయిల్ నుండి ${EMAIL} కు "Delete my account" అనే విషయంతో రాయండి. 7 రోజుల్లో తొలగించి, పూర్తయిందని జవాబిస్తాము.`,
        'యాప్ లేదా వెబ్ నుండి తొలగింపు వెంటనే జరుగుతుంది, తిరిగి పొందలేము.',
      ],
    },
    {
      heading: 'ఏమి తొలగించబడుతుంది',
      items: [
        'మీ ప్రొఫైల్: పేరు, ఈమెయిల్, ప్రొఫైల్ ఫోటో, చదువు మాధ్యమం మరియు లక్ష్యాలు.',
        'మేము మీ కోసం తయారుచేసిన ఈమెయిల్ సైన్ ఇన్ ఖాతా అయితే: నిల్వ ఉన్న పాస్‌వర్డ్ హాష్.',
        'మీ ప్రాక్టీస్ సెషన్లు, సమాధానాలు, స్కోర్లు, బలహీన అంశాల డేటా మరియు పురోగతి.',
        'మీ మాక్ టెస్ట్ ప్రయత్నాలు, ఫలితాలు మరియు లీడర్‌బోర్డ్ ఎంట్రీలు.',
        'My Tests లో మీరు తయారుచేసిన టెస్టులు.',
        'మీ ప్రశ్న నివేదికలు, తెరిచిన స్టడీ నోట్స్ రికార్డు, సైన్ ఇన్ సెషన్లు, పరికరాలు మరియు భద్రతా లాగ్.',
      ],
    },
    {
      heading: 'ఏమి ఉంచుతాము, ఎంతకాలం',
      items: [
        'బ్యాకప్‌లు: తొలగించిన డేటా డేటాబేస్ బ్యాకప్‌లలో 30 రోజుల వరకు ఉండవచ్చు.',
        'చట్టం ప్రకారం ఉంచాల్సిన రికార్డులు ఏవైనా ఉంటే, చట్టం కోరినంత కాలం మాత్రమే — మీ పేరు లేదా ఈమెయిల్‌తో సంబంధం లేకుండా — ఉంచుతాము.',
      ],
    },
    {
      heading: 'ఖాతాను ఉంచి కొంత డేటా మాత్రమే తొలగించడం',
      body: [`కొంత డేటా మాత్రమే (ఉదా: ప్రాక్టీస్ చరిత్ర) తొలగించాలంటే, మీ ఖాతా ఈమెయిల్ నుండి ${EMAIL} కు రాయండి. 7 రోజుల్లో పూర్తి చేస్తాము.`],
    },
    {
      heading: 'ప్రశ్నలు',
      body: [`తొలగింపు లేదా మీ డేటా గురించి ${EMAIL} కు సంప్రదించండి. యాప్ గోప్యతా విధానం: rsdeducation.vercel.app/privacy.`],
    },
  ],
}

export default function AppAccountDeletionPage() {
  return <LegalPage english={english} telugu={telugu} />
}
