// ============================================================
// app/privacy/page.tsx — Privacy Policy for the RSD Education app
// ============================================================
// The policy linked from the Android app (Play Console, Profile and sign-in).
// Short on purpose: only what the app collects and why. It must match the
// Play Console Data safety form (rsd-free-app/docs/PLAY_STORE.md).
// The website, which also sells Pro, has its own at /website-privacy.
// ============================================================

import type { Metadata } from 'next'
import LegalPage, { type LegalDocument } from '@/app/components/legal/LegalPage'

export const metadata: Metadata = {
  title: 'Privacy Policy — RSD Education',
  description: 'What the RSD Education app collects, why, and how to delete it.',
}

const EMAIL = 'rsdeducationplatform@gmail.com'

const english: LegalDocument = {
  title: 'Privacy Policy',
  updated: 'Last updated 27 November 2026',
  intro: [
    'This policy covers the free RSD Education Android app, run by the RSD Education developer. It explains what the app collects, why, and how you can delete it.',
  ],
  sections: [
    {
      heading: 'What we collect',
      items: [
        'Account: your name, email address, profile photo and Google account ID from Google when you sign in. We never see your Google password.',
        'Study preferences: your medium (Telugu or English) and learning goals.',
        'Study activity: your answers, practice sessions, mock test results and progress.',
        'Content you add: questions you add in My Tests, and reports you send about a question.',
        'Device: a random device code made by the app and the app version, so you can see and sign out your devices. A one-way hash of your IP address is kept to stop abuse; it cannot be turned back into your IP.',
      ],
    },
    {
      heading: 'Why we collect it',
      items: [
        'To sign you in and keep your progress safe when you change phones.',
        'To show your scores, history and weaker topics.',
        'To fix questions you report.',
        'To keep your account secure.',
      ],
    },
    {
      heading: 'Who processes it',
      body: ['We do not sell your data or use it for advertising. It is processed only by the services the app runs on: Google (sign-in), Supabase (database), Vercel (server hosting), Upstash (rate limiting) and Expo (app updates, which receives a random installation code). Mock test leaderboards show other learners your first name, surname initial and score.'],
    },
    {
      heading: 'Keeping and deleting your data',
      body: [
        'Your data is kept while your account exists. You can delete your account and all its data at any time in the app (Profile → Account → Delete account) or at rsdeducation.vercel.app/app-account-deletion. Deleted data may stay in backups for up to 30 days.',
      ],
    },
    {
      heading: 'Security',
      body: ['All data is sent over HTTPS, and sign-in tokens are stored securely.'],
    },
    {
      heading: 'Age',
      body: [
        'The app is for students aged 13 and older and for adults.',
      ],
    },
    {
      heading: 'Changes',
      body: ['If this policy changes, we will update this page and tell you in the app.'],
    },
    {
      heading: 'Contact',
      body: [`For any privacy question or deletion request, email ${EMAIL}.`],
    },
  ],
}

const telugu: LegalDocument = {
  title: 'గోప్యతా విధానం',
  updated: 'చివరిగా నవీకరించబడింది: 27 నవంబర్ 2026',
  intro: [
    'ఈ విధానం ఉచిత RSD Education ఆండ్రాయిడ్ యాప్‌కు వర్తిస్తుంది — RSD Education డెవలపర్ నడుపుతారు. యాప్ ఏమి సేకరిస్తుంది, ఎందుకు, మరియు దాన్ని ఎలా తొలగించాలో ఇక్కడ ఉంది.',
  ],
  sections: [
    {
      heading: 'మేము ఏమి సేకరిస్తాము',
      items: [
        'ఖాతా: మీరు సైన్ ఇన్ చేసినప్పుడు గూగుల్ నుండి మీ పేరు, ఈమెయిల్, ప్రొఫైల్ ఫోటో మరియు గూగుల్ ఖాతా గుర్తింపు. మీ గూగుల్ పాస్‌వర్డ్ మేము చూడము.',
        'చదువు ప్రాధాన్యతలు: మీ మాధ్యమం (తెలుగు లేదా ఇంగ్లీష్) మరియు లక్ష్యాలు.',
        'చదువు కార్యకలాపం: మీ సమాధానాలు, ప్రాక్టీస్ సెషన్లు, మాక్ టెస్ట్ ఫలితాలు మరియు పురోగతి.',
        'మీరు జోడించేవి: My Tests లో మీరు జోడించే ప్రశ్నలు, మరియు ప్రశ్నల గురించి మీరు పంపే నివేదికలు.',
        'పరికరం: యాప్ తయారుచేసే యాదృచ్ఛిక పరికర కోడ్ మరియు యాప్ వెర్షన్ — మీ పరికరాలను చూసి సైన్ అవుట్ చేయడానికి. దుర్వినియోగాన్ని ఆపడానికి మీ ఐపీ చిరునామా యొక్క వన్-వే హాష్ ఉంచుతాము; దాన్ని తిరిగి మీ ఐపీగా మార్చలేము.',
      ],
    },
    {
      heading: 'ఎందుకు సేకరిస్తాము',
      items: [
        'మిమ్మల్ని సైన్ ఇన్ చేయడానికి, ఫోన్ మారినా మీ పురోగతి సురక్షితంగా ఉండటానికి.',
        'మీ స్కోర్లు, చరిత్ర మరియు బలహీన అంశాలు చూపడానికి.',
        'మీరు నివేదించిన ప్రశ్నలను సరిచేయడానికి.',
        'మీ ఖాతా భద్రత కోసం.',
      ],
    },
    {
      heading: 'ఎవరు ప్రాసెస్ చేస్తారు',
      body: ['మేము మీ డేటాను అమ్మము, ప్రకటనల కోసం వాడము. యాప్ నడిచే సేవలు మాత్రమే దాన్ని ప్రాసెస్ చేస్తాయి: గూగుల్ (సైన్ ఇన్), Supabase (డేటాబేస్), Vercel (సర్వర్ హోస్టింగ్), Upstash (రేట్ లిమిటింగ్) మరియు Expo (యాప్ అప్‌డేట్‌లు — దీనికి యాదృచ్ఛిక ఇన్‌స్టాలేషన్ కోడ్ అందుతుంది). మాక్ టెస్ట్ లీడర్‌బోర్డులో మీ మొదటి పేరు, ఇంటి పేరులోని మొదటి అక్షరం మరియు స్కోరు ఇతరులకు కనిపిస్తాయి.'],
    },
    {
      heading: 'డేటా ఉంచడం మరియు తొలగించడం',
      body: [
        'మీ ఖాతా ఉన్నంత వరకు మీ డేటా ఉంటుంది. యాప్‌లో (ప్రొఫైల్ → Account → Delete account) లేదా rsdeducation.vercel.app/app-account-deletion లో మీ ఖాతాను మరియు డేటాను ఎప్పుడైనా తొలగించవచ్చు. తొలగించిన డేటా బ్యాకప్‌లలో 30 రోజుల వరకు ఉండవచ్చు.',
      ],
    },
    {
      heading: 'భద్రత',
      body: ['అన్ని డేటా HTTPS ద్వారా పంపబడుతుంది, సైన్ ఇన్ టోకెన్లు సురక్షితంగా నిల్వ ఉంటాయి.'],
    },
    {
      heading: 'వయసు',
      body: [
        'ఈ యాప్ 13 ఏళ్లు మరియు ఆపై వయసు విద్యార్థులు మరియు పెద్దల కోసం.',
      ],
    },
    {
      heading: 'మార్పులు',
      body: ['ఈ విధానం మారితే, ఈ పేజీని నవీకరించి యాప్‌లో తెలియజేస్తాము.'],
    },
    {
      heading: 'సంప్రదింపు',
      body: [`గోప్యత ప్రశ్నలు లేదా తొలగింపు అభ్యర్థనల కోసం ${EMAIL} కు ఈమెయిల్ చేయండి.`],
    },
  ],
}

export default function PrivacyPage() {
  return <LegalPage english={english} telugu={telugu} />
}
