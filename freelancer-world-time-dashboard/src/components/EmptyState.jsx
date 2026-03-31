function EmptyState() {
  return (
    <section className="glass-panel flex min-h-72 flex-col items-center justify-center px-6 py-10 text-center">
      <p className="text-lg font-semibold text-[var(--text-strong)]">
        No locations match your filters
      </p>
      <p className="mt-3 max-w-md text-sm leading-6 text-[var(--text-soft)]">
        Try a broader country, city, or search query, or switch off the
        favorites-only filter.
      </p>
    </section>
  );
}

export default EmptyState;
