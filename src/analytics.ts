type Listener = (name: string, data: Record<string, unknown>) => void;

const listeners = new Set<Listener>();

export function onTrackEvent(fn: Listener) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function trackEvent(name: string, data: Record<string, unknown>) {
  console.log(`[analytics] ${name}`, data);
  listeners.forEach((fn) => fn(name, data));
}

console.log('[analytics] module ready — open the cart sidebar and click a Smart Pick to fire recommendation_clicked');
