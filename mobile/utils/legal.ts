// Shown on the login screen and in Profile → Legal. Google Play rejects exam apps
// that could look official, so the app says plainly that it is independent
// (the website's Terms say the same).
export const GOVERNMENT_DISCLAIMER = 'RSD Education is an independent study app. It is not affiliated with, endorsed by or connected to the Government of Andhra Pradesh, the School Education Department or any exam authority.';

// Google Play's Misleading Claims policy: an app that shows government
// information (exam pattern, syllabus, dates) must link the official source.
// Shown in Roadmap → Exam pattern and Profile → Legal; the store description
// lists the same links (store-listing/descriptions.md).
export const OFFICIAL_SOURCES = [
  {label: 'Commissionerate of School Education, Government of Andhra Pradesh', url: 'https://cse.ap.gov.in'},
  {label: 'Official AP DSC application portal', url: 'https://tet2dsc.apcfss.in'},
] as const;
export const OFFICIAL_SOURCES_NOTE = 'Exam notifications, syllabus, pattern, dates and results come only from the Government of Andhra Pradesh. Always confirm them on the official websites:';
