import { startTransition, useDeferredValue, useEffect, useState } from "react";
import EmptyState from "./components/EmptyState";
import FiltersBar from "./components/FiltersBar";
import Hero from "./components/Hero";
import StatsRow from "./components/StatsRow";
import TimeCard from "./components/TimeCard";
import { WORLD_TIME_LOCATIONS } from "./constants/timezones";
import { formatClipboardText, getLocalTimeValue } from "./utils/time";

const FAVORITES_KEY = "freelancer-world-time-favorites";
const THEME_KEY = "freelancer-world-time-theme";

function App() {
  const [now, setNow] = useState(() => new Date());
  const [favorites, setFavorites] = useState(() => {
    try {
      const storedValue = localStorage.getItem(FAVORITES_KEY);
      const parsedValue = storedValue ? JSON.parse(storedValue) : [];
      return Array.isArray(parsedValue) ? parsedValue : [];
    } catch {
      return [];
    }
  });
  const [theme, setTheme] = useState(() => {
    const storedTheme = localStorage.getItem(THEME_KEY);

    if (storedTheme === "light" || storedTheme === "dark") {
      return storedTheme;
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [countryQuery, setCountryQuery] = useState("");
  const [cityQuery, setCityQuery] = useState("");
  const [sortBy, setSortBy] = useState("alphabetical");
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);
  const [copiedId, setCopiedId] = useState("");
  const [locationState, setLocationState] = useState({
    title: "Detecting your location",
    description:
      "Allow browser geolocation to show your current city and country here.",
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  });

  const deferredSearch = useDeferredValue(searchQuery);
  const isDarkMode = theme === "dark";
  const favoriteIds = new Set(favorites);
  const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem(THEME_KEY, theme);
    document.documentElement.classList.toggle("dark", isDarkMode);
  }, [isDarkMode, theme]);

  useEffect(() => {
    if (!navigator.geolocation) {
      setLocationState({
        title: "Location unavailable",
        description:
          "This browser does not support geolocation, so your current city cannot be detected.",
        timezone: userTimezone,
      });
      return undefined;
    }

    let isMounted = true;
    const controller = new AbortController();

    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const response = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${coords.latitude}&longitude=${coords.longitude}&localityLanguage=en`,
            { signal: controller.signal },
          );

          if (!response.ok) {
            throw new Error("Reverse geocoding failed");
          }

          const data = await response.json();

          if (!isMounted) {
            return;
          }

          const city =
            data.city || data.locality || data.principalSubdivision || "Your city";
          const country = data.countryName || "Your country";

          setLocationState({
            title: `${city}, ${country}`,
            description:
              "Showing your approximate current city and country from browser geolocation.",
            timezone: data.timezone || userTimezone,
          });
        } catch {
          if (!isMounted) {
            return;
          }

          setLocationState({
            title: "Location found",
            description:
              "Geolocation is enabled, but reverse geocoding could not return a city name right now.",
            timezone: userTimezone,
          });
        }
      },
      () => {
        if (!isMounted) {
          return;
        }

        setLocationState({
          title: "Location access off",
          description:
            "Enable browser geolocation if you want your current city and country at the top of the dashboard.",
          timezone: userTimezone,
        });
      },
      {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 300000,
      },
    );

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [userTimezone]);

  useEffect(() => {
    if (!copiedId) {
      return undefined;
    }

    const timeout = window.setTimeout(() => {
      setCopiedId("");
    }, 1600);

    return () => window.clearTimeout(timeout);
  }, [copiedId]);

  const availableCountries = Array.from(
    new Set(WORLD_TIME_LOCATIONS.map((location) => location.country)),
  ).sort((left, right) => left.localeCompare(right));

  const availableCities = Array.from(
    new Set(
      WORLD_TIME_LOCATIONS.filter((location) =>
        countryQuery
          ? location.country
              .toLowerCase()
              .includes(countryQuery.trim().toLowerCase())
          : true,
      ).map((location) => location.city),
    ),
  ).sort((left, right) => left.localeCompare(right));

  const filteredLocations = WORLD_TIME_LOCATIONS.filter((location) => {
    const normalizedSearch = deferredSearch.trim().toLowerCase();
    const normalizedCountry = countryQuery.trim().toLowerCase();
    const normalizedCity = cityQuery.trim().toLowerCase();

    const matchesSearch =
      !normalizedSearch ||
      [
        location.country,
        location.city,
        location.region,
        location.timezone,
      ].some((value) => value.toLowerCase().includes(normalizedSearch));

    const matchesCountry =
      !normalizedCountry ||
      location.country.toLowerCase().includes(normalizedCountry);

    const matchesCity =
      !normalizedCity || location.city.toLowerCase().includes(normalizedCity);

    const matchesFavorites =
      !showOnlyFavorites || favoriteIds.has(location.id);

    return (
      matchesSearch && matchesCountry && matchesCity && matchesFavorites
    );
  }).sort((left, right) => {
    const favoriteDelta =
      Number(favoriteIds.has(right.id)) - Number(favoriteIds.has(left.id));

    if (favoriteDelta !== 0) {
      return favoriteDelta;
    }

    if (sortBy === "time") {
      const leftValue = getLocalTimeValue(now, left.timezone);
      const rightValue = getLocalTimeValue(now, right.timezone);
      return leftValue - rightValue || left.country.localeCompare(right.country);
    }

    if (sortBy === "country") {
      return (
        left.country.localeCompare(right.country) ||
        left.city.localeCompare(right.city)
      );
    }

    return `${left.country} ${left.city}`.localeCompare(
      `${right.country} ${right.city}`,
    );
  });

  const animationKey = `${sortBy}:${showOnlyFavorites}:${countryQuery}:${cityQuery}:${deferredSearch}`;

  function handleFavoriteToggle(id) {
    setFavorites((currentFavorites) => {
      if (currentFavorites.includes(id)) {
        return currentFavorites.filter((favoriteId) => favoriteId !== id);
      }

      return [...currentFavorites, id];
    });
  }

  async function handleCopyTime(location) {
    const textToCopy = formatClipboardText(location, now);

    try {
      if (!navigator.clipboard) {
        throw new Error("Clipboard unavailable");
      }

      await navigator.clipboard.writeText(textToCopy);
      setCopiedId(location.id);
    } catch {
      window.prompt("Copy this time manually:", textToCopy);
    }
  }

  function handleResetFilters() {
    setSearchQuery("");
    setCountryQuery("");
    setCityQuery("");
    setSortBy("alphabetical");
    setShowOnlyFavorites(false);
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-strong)]">
      <div className="background-orb background-orb-left" />
      <div className="background-orb background-orb-right" />

      <main className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <Hero locationState={locationState} />

        <StatsRow
          totalCountries={WORLD_TIME_LOCATIONS.length}
          favoriteCount={favorites.length}
          userTimezone={userTimezone}
        />

        <FiltersBar
          searchQuery={searchQuery}
          onSearchChange={(event) => {
            const value = event.target.value;
            startTransition(() => setSearchQuery(value));
          }}
          countryValue={countryQuery}
          onCountryChange={(event) => {
            const value = event.target.value;
            startTransition(() => setCountryQuery(value));
          }}
          cityValue={cityQuery}
          onCityChange={(event) => {
            const value = event.target.value;
            startTransition(() => setCityQuery(value));
          }}
          sortValue={sortBy}
          onSortChange={(event) => setSortBy(event.target.value)}
          onlyFavorites={showOnlyFavorites}
          onToggleFavorites={(event) =>
            setShowOnlyFavorites(event.target.checked)
          }
          onReset={handleResetFilters}
          countries={availableCountries}
          cities={availableCities}
          darkMode={isDarkMode}
          onToggleTheme={() =>
            setTheme((currentTheme) =>
              currentTheme === "dark" ? "light" : "dark",
            )
          }
        />

        {filteredLocations.length === 0 ? (
          <EmptyState />
        ) : (
          <section
            aria-label="Live time cards"
            className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
          >
            {filteredLocations.map((location) => (
              <TimeCard
                key={`${location.id}:${animationKey}`}
                location={location}
                now={now}
                isFavorite={favoriteIds.has(location.id)}
                isCopied={copiedId === location.id}
                onToggleFavorite={handleFavoriteToggle}
                onCopyTime={handleCopyTime}
              />
            ))}
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
