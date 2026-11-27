// ============================================================
// app/terms/page.tsx — Terms of Service for the RSD Education app
// ============================================================
// The terms linked from the Android app. The website, which also sells Pro,
// has its own at /website-terms.
// ============================================================

import type { Metadata } from 'next'
import LegalPage, { type LegalDocument } from '@/app/components/legal/LegalPage'

export const metadata: Metadata = {
  title: 'Terms of Service — RSD Education',
  description: 'The terms for using the free RSD Education app.',
}

const EMAIL = 'rsdeducationplatform@gmail.com'

const english: LegalDocument = {
  title: 'RSD Education app: Terms of Service',
  updated: 'Last updated 27 November 2026',
  intro: [
    'RSD Education is a free study app for teacher exam preparation, run by the RSD Education developer. By using the app you agree to these terms.',
  ],
  sections: [
    {
      heading: 'What the app is',
      body: [
        'The app gives you practice questions by subject and topic, mock tests, your own custom tests, a 90-day study plan with study notes, and a record of how you performed, in Telugu and English medium. It is a study aid.',
        'Some study notes, questions and explanations are prepared with the help of AI tools and then checked by us.',
      ],
    },
    {
      heading: 'What we do not promise',
      items: [
        'We do not guarantee that you will pass any exam or be selected for any post. Your result depends on your own preparation.',
        'We do not guarantee that our questions will appear in any real exam. All questions, tests and notes are prepared by us.',
        'We do not guarantee that every question, answer or explanation is free of mistakes. Always check anything important against standard textbooks.',
      ],
    },
    {
      heading: 'If you find a mistake',
      body: ['Every question has a Report button. Reports are reviewed and corrected questions are updated for everyone.'],
    },
    {
      heading: 'Your account',
      body: [
        'You sign in with Google; accounts we create ourselves may sign in with an email and password. One account is for one person, and it is signed in on one device at a time: signing in on a new device signs out the previous one.',
        'You are responsible for what happens under your account. You can sign out of all devices from your profile.',
      ],
    },
    {
      heading: 'Age',
      body: [
        'You must be 13 or older to use the app.',
      ],
    },
    {
      heading: 'Using the material',
      body: ['The questions, explanations and notes are for your personal study. You may not copy, republish, sell or share them, including screenshots in groups or on other platforms.'],
    },
    {
      heading: 'Availability',
      body: ['We try to keep the app running, but we cannot promise it will always be available. Maintenance or a failure at one of our providers may interrupt it.'],
    },
    {
      heading: 'Ending your use',
      body: ['You can stop using the app and delete your account at any time. We may suspend an account that shares access, tries to extract the question bank, or interferes with the service for others.'],
    },
    {
      heading: 'Changes to these terms',
      body: ['If we change these terms in a way that matters, we will say so in the app. Continuing to use the app after that means you accept the change.'],
    },
    {
      heading: 'Governing law',
      body: ['These terms are governed by the laws of India. If you have a complaint, please write to us first and we will try to resolve it.'],
    },
    {
      heading: 'Contact',
      body: [`For anything about your account, a complaint, or a mistake in a question, contact ${EMAIL}.`],
    },
  ],
}

const telugu: LegalDocument = {
  title: 'RSD Education యాప్: నిబంధనలు',
  updated: 'చివరిగా నవీకరించబడింది: 27 నవంబర్ 2026',
  intro: [
    'RSD Education అనేది ఉపాధ్యాయ పరీక్షల సన్నద్ధత కోసం ఉచిత చదువు యాప్ — RSD Education డెవలపర్ నడుపుతారు. యాప్‌ను వాడటం ద్వారా మీరు ఈ నిబంధనలకు అంగీకరిస్తున్నారు.',
  ],
  sections: [
    {
      heading: 'ఈ యాప్ ఏమిటి',
      body: [
        'సబ్జెక్ట్ మరియు అంశాల వారీ ప్రాక్టీస్ ప్రశ్నలు, మాక్ టెస్టులు, మీ సొంత టెస్టులు, స్టడీ నోట్స్‌తో 90 రోజుల ప్రణాళిక, మరియు మీ ప్రదర్శన రికార్డు — తెలుగు మరియు ఇంగ్లీష్ మాధ్యమాల్లో. ఇది ఒక చదువు సహాయకం.',
        'కొన్ని స్టడీ నోట్స్, ప్రశ్నలు మరియు వివరణలు AI సాధనాల సహాయంతో తయారు చేసి, తర్వాత మేము పరిశీలిస్తాము.',
      ],
    },
    {
      heading: 'మేము ఏమి హామీ ఇవ్వము',
      items: [
        'మీరు ఏ పరీక్షలోనైనా ఉత్తీర్ణులవుతారని లేదా ఎంపిక అవుతారని హామీ ఇవ్వము. ఫలితం మీ సన్నద్ధతపై ఆధారపడి ఉంటుంది.',
        'మా ప్రశ్నలు ఏ అసలు పరీక్షలోనూ వస్తాయని హామీ ఇవ్వము. అన్ని ప్రశ్నలు, టెస్టులు మరియు నోట్స్ మేము తయారు చేసినవి.',
        'ప్రతి ప్రశ్న, సమాధానం లేదా వివరణ తప్పులు లేకుండా ఉంటుందని హామీ ఇవ్వము. ముఖ్యమైనవి ప్రామాణిక పాఠ్యపుస్తకాలతో సరిచూసుకోండి.',
      ],
    },
    {
      heading: 'తప్పు కనిపిస్తే',
      body: ['ప్రతి ప్రశ్నకు "Report" బటన్ ఉంది. నివేదికలు పరిశీలించబడతాయి, సరిదిద్దిన ప్రశ్నలు అందరికీ నవీకరించబడతాయి.'],
    },
    {
      heading: 'మీ ఖాతా',
      body: [
        'మీరు గూగుల్‌తో సైన్ ఇన్ చేస్తారు; మేమే తయారుచేసే ఖాతాలు ఈమెయిల్ మరియు పాస్‌వర్డ్‌తో సైన్ ఇన్ చేయవచ్చు. ఒక ఖాతా ఒక వ్యక్తికి; ఒకేసారి ఒక పరికరంలో మాత్రమే సైన్ ఇన్ అయి ఉంటుంది.',
        'మీ ఖాతా కింద జరిగే దానికి మీరే బాధ్యులు. ప్రొఫైల్ నుండి అన్ని పరికరాల నుండి సైన్ అవుట్ చేయవచ్చు.',
      ],
    },
    {
      heading: 'వయసు',
      body: [
        'యాప్‌ను వాడటానికి మీ వయసు 13 లేదా అంతకంటే ఎక్కువ ఉండాలి.',
      ],
    },
    {
      heading: 'విషయ వినియోగం',
      body: ['ప్రశ్నలు, వివరణలు మరియు నోట్స్ మీ వ్యక్తిగత చదువు కోసం మాత్రమే. వాటిని కాపీ చేయడం, ప్రచురించడం, అమ్మడం లేదా పంచడం — స్క్రీన్‌షాట్‌లతో సహా — అనుమతించబడదు.'],
    },
    {
      heading: 'లభ్యత',
      body: ['యాప్‌ను నిరంతరం నడిపేందుకు ప్రయత్నిస్తాము, కానీ ఎల్లప్పుడూ అందుబాటులో ఉంటుందని హామీ ఇవ్వలేము.'],
    },
    {
      heading: 'వినియోగం ముగించడం',
      body: ['మీరు ఎప్పుడైనా యాప్ వాడటం ఆపి ఖాతాను తొలగించవచ్చు. ప్రవేశాన్ని పంచుకునే, ప్రశ్న బ్యాంకును తీసుకోవడానికి ప్రయత్నించే, లేదా సేవను ఆటంకపరిచే ఖాతాలను నిలిపివేయవచ్చు.'],
    },
    {
      heading: 'నిబంధనల మార్పులు',
      body: ['ముఖ్యమైన మార్పులు చేస్తే యాప్‌లో తెలియజేస్తాము. ఆ తర్వాత వాడటం కొనసాగిస్తే మార్పును అంగీకరించినట్టే.'],
    },
    {
      heading: 'వర్తించే చట్టం',
      body: ['ఈ నిబంధనలకు భారతదేశ చట్టాలు వర్తిస్తాయి. ఫిర్యాదు ఉంటే ముందుగా మాకు రాయండి — పరిష్కరించడానికి ప్రయత్నిస్తాము.'],
    },
    {
      heading: 'సంప్రదింపు',
      body: [`ఖాతా, ఫిర్యాదు, లేదా ప్రశ్నలో తప్పు గురించి ${EMAIL} కు సంప్రదించండి.`],
    },
  ],
}

export default function TermsPage() {
  return <LegalPage english={english} telugu={telugu} />
}
