import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

/**
 * Query-string state that is safe with prerendered HTML.
 * Static pages are generated without a query string, so reading ?params
 * during the first (hydration) render would cause a mismatch. This hook
 * returns empty params until the page has hydrated, then the real ones.
 */
export default function useClientSearchParams() {
  const [params, setParams] = useSearchParams();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return [ready ? params : new URLSearchParams(), setParams, ready];
}
