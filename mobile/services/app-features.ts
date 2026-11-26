// Switches the admin controls at /admin/app-updates, read from the public
// /api/app/features endpoint (lib/app-payments-setting.ts on the website).
//
// payments: show plans, prices, "Pro plans" / "Unlock" buttons and the
// purchase screen. OFF by default: until the server answers (and when it never
// has), the app shows no payment UI at all. The server also refuses purchases
// from the app while it is off.
import { useQuery } from '@tanstack/react-query';
import { API_BASE_URL } from '@/utils/config';
import { vault } from './vault';
import { planSource } from './payment-service';
import { parseFeatures, type AppFeatures } from '@/utils/app-features';

const CACHE_KEY = 'app-features';

async function loadFeatures(): Promise<AppFeatures> {
  try {
    // Plain fetch: public, and works signed out.
    const response = await fetch(`${API_BASE_URL}/api/app/features`, {signal: AbortSignal.timeout(8000)});
    if (!response.ok) throw new Error(String(response.status));
    const features = parseFeatures(await response.json());
    void vault.write(CACHE_KEY, features).catch(() => {});
    return features;
  } catch {
    // Offline: the last answer this phone saw, else everything off.
    return parseFeatures(await vault.read<AppFeatures>(CACHE_KEY).catch(() => null));
  }
}

export function useAppFeatures() {
  return useQuery({queryKey: ['app-features'], queryFn: loadFeatures, staleTime: 60_000});
}

/** Show any payment UI? Only when this build can sell (planSource) AND the admin switch is on. */
export function useShowsPlans() {
  const {data} = useAppFeatures();
  return planSource !== null && data?.payments === true;
}
