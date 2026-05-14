import React from 'react';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { KIOSK_CONFIG } from '../config';

export function StripeProvider({ children }: { children: React.ReactNode }) {
  const clientKey = KIOSK_CONFIG.STRIPE_CLIENT_KEY;

  const stripePromise = React.useMemo(() => {
    // Always provide an Elements context so hooks never crash.
    // If the key is missing, Elements will initialize with `null` and
    // payment screens can gracefully show "not configured".
    if (!clientKey || !String(clientKey).trim()) return Promise.resolve(null);
    return loadStripe(clientKey);
  }, [clientKey]);

  return <Elements stripe={stripePromise}>{children}</Elements>;
}

