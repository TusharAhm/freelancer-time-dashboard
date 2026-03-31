function Hero({ locationState }) {
  return (
    <header className="grid gap-6 lg:grid-cols-[1.5fr_0.9fr]">
      <section className="glass-panel relative overflow-hidden p-6 sm:p-8">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(62,103,255,0.22),_transparent_42%),radial-gradient(circle_at_bottom_right,_rgba(14,165,233,0.2),_transparent_35%)]" />
        <div className="relative space-y-4">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--text-soft)]">
            Remote-Friendly
          </div>
          <div className="space-y-3">
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-[var(--text-strong)] sm:text-5xl">
              Live World Time for Freelancers
            </h1>
            <p className="max-w-2xl text-base leading-7 text-[var(--text-soft)] sm:text-lg">
              Check working hours across countries, compare overlap windows, and
              keep your favorite locations close while you plan calls and client
              handoffs.
            </p>
          </div>
        </div>
      </section>

      <aside className="glass-panel p-6 sm:p-7">
        <p className="text-sm font-medium uppercase tracking-[0.22em] text-[var(--text-soft)]">
          Your location
        </p>
        <div className="mt-5 space-y-3">
          <p className="text-2xl font-semibold text-[var(--text-strong)]">
            {locationState.title}
          </p>
          <p className="text-sm leading-6 text-[var(--text-soft)]">
            {locationState.description}
          </p>
          <div className="inline-flex rounded-full border border-white/12 bg-white/6 px-3 py-1.5 text-xs font-medium text-[var(--text-muted)]">
            {locationState.timezone}
          </div>
        </div>
      </aside>
    </header>
  );
}

export default Hero;
