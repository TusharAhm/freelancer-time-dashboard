function StatsRow({ totalCountries, favoriteCount, userTimezone }) {
  const stats = [
    {
      label: "Total countries",
      value: totalCountries,
      helper: "Default coverage list",
    },
    {
      label: "Favorites",
      value: favoriteCount,
      helper: "Pinned for quick access",
    },
    {
      label: "Current timezone",
      value: userTimezone,
      helper: "Detected from your browser",
    },
  ];

  return (
    <section
      aria-label="Dashboard stats"
      className="grid gap-4 md:grid-cols-3"
    >
      {stats.map((stat) => (
        <article key={stat.label} className="stat-card">
          <p className="text-sm font-medium text-[var(--text-soft)]">
            {stat.label}
          </p>
          <p className="mt-3 text-2xl font-semibold tracking-tight text-[var(--text-strong)]">
            {stat.value}
          </p>
          <p className="mt-2 text-sm text-[var(--text-muted)]">{stat.helper}</p>
        </article>
      ))}
    </section>
  );
}

export default StatsRow;
