const formatterCache = new Map();

function getFormatter(locale, timeZone, options) {
  const key = `${locale}:${timeZone}:${JSON.stringify(options)}`;

  if (!formatterCache.has(key)) {
    formatterCache.set(
      key,
      new Intl.DateTimeFormat(locale, {
        ...options,
        timeZone,
      }),
    );
  }

  return formatterCache.get(key);
}

function getParts(date, timeZone, options) {
  return getFormatter("en-US", timeZone, options).formatToParts(date);
}

export function formatLocalTime(date, timeZone) {
  return getFormatter("en-US", timeZone, {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
  }).format(date);
}

export function formatLocalDate(date, timeZone) {
  return getFormatter("en-US", timeZone, {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function getTimeZoneName(date, timeZone) {
  const parts = getParts(date, timeZone, {
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "longGeneric",
  });

  return (
    parts.find((part) => part.type === "timeZoneName")?.value ?? timeZone
  );
}

export function getUtcOffset(date, timeZone, fallback = "UTC+00:00") {
  const parts = getParts(date, timeZone, {
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "shortOffset",
  });
  const rawOffset =
    parts.find((part) => part.type === "timeZoneName")?.value ?? "";

  if (rawOffset === "GMT") {
    return "UTC+00:00";
  }

  const match = rawOffset.match(/GMT([+-])(\d{1,2})(?::?(\d{2}))?/);

  if (!match) {
    return fallback;
  }

  const [, sign, hours, minutes = "00"] = match;

  return `UTC${sign}${hours.padStart(2, "0")}:${minutes.padStart(2, "0")}`;
}

export function getLocalTimeValue(date, timeZone) {
  const parts = getParts(date, timeZone, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  });

  const hour = Number(parts.find((part) => part.type === "hour")?.value ?? 0);
  const minute = Number(
    parts.find((part) => part.type === "minute")?.value ?? 0,
  );
  const second = Number(
    parts.find((part) => part.type === "second")?.value ?? 0,
  );

  return hour * 3600 + minute * 60 + second;
}

export function formatClipboardText(location, date) {
  const time = formatLocalTime(date, location.timezone);
  const formattedDate = formatLocalDate(date, location.timezone);
  const timezoneName = getTimeZoneName(date, location.timezone);
  const offset = getUtcOffset(date, location.timezone, location.offsetLabel);

  return `${location.country} (${location.city}) - ${time} on ${formattedDate} - ${timezoneName} (${offset})`;
}
