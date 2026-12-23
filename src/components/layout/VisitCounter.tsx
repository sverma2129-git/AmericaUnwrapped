import Script from 'next/script';
import { GOATCOUNTER_CODE } from '@/lib/analytics';

/** Loads the cookie-free visit counter, but only once a GoatCounter code is set in `src/lib/analytics.ts`. */
export default function VisitCounter() {
  if (!GOATCOUNTER_CODE) return null;
  return (
    <Script
      src="https://gc.zgo.at/count.js"
      data-goatcounter={`https://${GOATCOUNTER_CODE}.goatcounter.com/count`}
      strategy="afterInteractive"
    />
  );
}
