import {
  formatLocalDate,
  formatLocalTime,
  getTimeZoneName,
  getUtcOffset,
} from "../utils/time";

function TimeCard({
  location,
  now,
  isFavorite,
  isCopied,
  onToggleFavorite,
  onCopyTime,
}) {
  const localTime = formatLocalTime(now, location.timezone);
  const localDate = formatLocalDate(now, location.timezone);
  const timezoneName = getTimeZoneName(now, location.timezone);
  const utcOffset = getUtcOffset(now, location.timezone, location.offsetLabel);

  return (
    <article className="time-card animate-card-in">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div
            className="mt-1 text-3xl"
            aria-label={`${location.country} flag`}
            role="img"
          >
            {location.flag}
          </div>
          <div>
            <p className="text-lg font-semibold text-[var(--text-strong)]">
              {location.country}
            </p>
            <p className="mt-1 text-sm text-[var(--text-soft)]">
              {location.city} • {location.region}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onToggleFavorite(location.id)}
          className={`favorite-button ${isFavorite ? "favorite-active" : ""}`}
          aria-pressed={isFavorite}
          aria-label={
            isFavorite
              ? `Remove ${location.country} from favorites`
              : `Add ${location.country} to favorites`
          }
        >
          {isFavorite ? "Pinned" : "Pin"}
        </button>
      </div>

      <div className="mt-7">
        <p className="time-text">{localTime}</p>
        <p className="mt-2 text-sm text-[var(--text-soft)]">{localDate}</p>
      </div>

      <dl className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="data-chip">
          <dt className="text-xs uppercase tracking-[0.22em] text-[var(--text-muted)]">
            Timezone
          </dt>
          <dd className="mt-1 text-sm font-medium text-[var(--text-strong)]">
            {timezoneName}
          </dd>
        </div>

        <div className="data-chip">
          <dt className="text-xs uppercase tracking-[0.22em] text-[var(--text-muted)]">
            UTC offset
          </dt>
          <dd className="mt-1 text-sm font-medium text-[var(--text-strong)]">
            {utcOffset}
          </dd>
        </div>

        <div className="data-chip sm:col-span-2">
          <dt className="text-xs uppercase tracking-[0.22em] text-[var(--text-muted)]">
            IANA zone
          </dt>
          <dd className="mt-1 break-all text-sm font-medium text-[var(--text-strong)]">
            {location.timezone}
          </dd>
        </div>
      </dl>

      <div className="mt-6 flex items-center justify-between gap-3">
        <span className="text-sm text-[var(--text-muted)]">
          {isFavorite ? "Pinned for quick access" : "Available to pin"}
        </span>
        <button
          type="button"
          onClick={() => onCopyTime(location)}
          className="action-button"
          aria-label={`Copy current time for ${location.country}`}
        >
          {isCopied ? "Copied" : "Copy time"}
        </button>
      </div>
    </article>
  );
}

export default TimeCard;
