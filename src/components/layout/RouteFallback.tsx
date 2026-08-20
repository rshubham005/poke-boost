/**
 * Shown while a lazily-loaded route chunk downloads.
 *
 * Deliberately near-empty: it reserves the viewport height so the header does
 * not jump, and it announces politely rather than flashing a spinner that
 * usually resolves in under 100ms on a warm cache.
 */
export function RouteFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-[60vh]"
      style={{ minHeight: 'calc(100vh - var(--header-h) - var(--announcement-h))' }}
    >
      <span className="sr-only">Loading</span>
    </div>
  );
}
