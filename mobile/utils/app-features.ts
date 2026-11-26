// The admin's app switches (/admin/app-updates) as the app reads them.
// Payments are OFF unless the server explicitly says true.
export type AppFeatures = {payments: boolean};

export function parseFeatures(value: unknown): AppFeatures {
  return {payments: (value as {payments?: unknown} | null)?.payments === true};
}
