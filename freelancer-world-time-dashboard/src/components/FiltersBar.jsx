function FiltersBar({
  searchQuery,
  onSearchChange,
  countryValue,
  onCountryChange,
  cityValue,
  onCityChange,
  sortValue,
  onSortChange,
  onlyFavorites,
  onToggleFavorites,
  onReset,
  countries,
  cities,
  darkMode,
  onToggleTheme,
}) {
  return (
    <section className="glass-panel space-y-5 p-5 sm:p-6">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-[var(--text-strong)]">
            Compare live working hours
          </h2>
          <p className="mt-1 text-sm text-[var(--text-soft)]">
            Search, sort, pin, and narrow the list with country and city
            selectors.
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleTheme}
          className="action-button w-full justify-center lg:w-auto"
          aria-pressed={darkMode}
          aria-label={`Switch to ${darkMode ? "light" : "dark"} mode`}
        >
          <span>{darkMode ? "Light mode" : "Dark mode"}</span>
        </button>
      </div>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
        <label className="field-shell xl:col-span-2">
          <span className="field-label">Search</span>
          <input
            type="search"
            value={searchQuery}
            onChange={onSearchChange}
            className="field-input"
            placeholder="Search country, city, region, timezone"
          />
        </label>

        <label className="field-shell">
          <span className="field-label">Country selector</span>
          <input
            type="text"
            list="country-options"
            value={countryValue}
            onChange={onCountryChange}
            className="field-input"
            placeholder="All countries"
          />
          <datalist id="country-options">
            {countries.map((country) => (
              <option key={country} value={country} />
            ))}
          </datalist>
        </label>

        <label className="field-shell">
          <span className="field-label">City selector</span>
          <input
            type="text"
            list="city-options"
            value={cityValue}
            onChange={onCityChange}
            className="field-input"
            placeholder="All cities"
          />
          <datalist id="city-options">
            {cities.map((city) => (
              <option key={city} value={city} />
            ))}
          </datalist>
        </label>

        <label className="field-shell">
          <span className="field-label">Sort by</span>
          <select
            value={sortValue}
            onChange={onSortChange}
            className="field-input appearance-none"
          >
            <option value="alphabetical">A-Z</option>
            <option value="time">Current time</option>
            <option value="country">Country</option>
          </select>
        </label>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <label className="inline-flex items-center gap-3 rounded-full border border-white/12 bg-white/6 px-4 py-2 text-sm text-[var(--text-soft)]">
          <input
            type="checkbox"
            checked={onlyFavorites}
            onChange={onToggleFavorites}
            className="h-4 w-4 rounded border-white/20 bg-transparent accent-[var(--accent)]"
          />
          Show only favorites
        </label>

        <button
          type="button"
          onClick={onReset}
          className="action-button w-full justify-center sm:w-auto"
        >
          Reset filters
        </button>
      </div>
    </section>
  );
}

export default FiltersBar;
