export function RouteLoadingFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[55vh] flex-col items-center justify-center bg-ivory px-4 py-16 text-center"
    >
      <div className="h-9 w-9 animate-spin rounded-full border-2 border-gold-hairline border-t-maroon" />
      <p className="mt-4 font-serif text-lg font-medium tracking-[0.06em] text-ink-muted">
        Preparing HEMA BOUTIQUE...
      </p>
    </div>
  );
}
