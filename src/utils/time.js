// A JS Date has no intrinsic timezone — these helpers re-derive wall-clock
// values for an arbitrary IANA zone via Intl, which is the only reliable
// cross-browser way to do zone math without a date library.

// Building an Intl.DateTimeFormat is slow, so keep one per timezone.
const partsCache = new Map()

// Returns the cached formatter for `timeZone`, creating it on first use.
function getFormatter(timeZone) {
  let formatter = partsCache.get(timeZone)
  if (!formatter) {
    formatter = new Intl.DateTimeFormat('en-US', {
      timeZone,
      hour12: false,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    })
    partsCache.set(timeZone, formatter)
  }
  return formatter
}

/** Wall-clock parts (year..second, plus ms) of `date` as seen in `timeZone`. */
export function getZonedParts(date, timeZone) {
  const parts = getFormatter(timeZone).formatToParts(date)
  const map = {}
  for (const part of parts) {
    // Skip separators such as ':' and '/'.
    if (part.type !== 'literal') map[part.type] = part.value
  }
  return {
    year: Number(map.year),
    month: Number(map.month),
    day: Number(map.day),
    // Some engines report midnight as '24' when hour12 is false.
    hour: Number(map.hour === '24' ? '0' : map.hour),
    minute: Number(map.minute),
    second: Number(map.second),
    ms: date.getMilliseconds(),
  }
}

/** UTC offset of `timeZone` at `date`, e.g. "UTC+5:30". */
export function getUtcOffsetLabel(date, timeZone) {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone,
    timeZoneName: 'shortOffset',
  })
  const part = formatter.formatToParts(date).find((p) => p.type === 'timeZoneName')
  // Intl gives 'GMT+5:30'; show 'UTC+5:30' instead.
  return part ? part.value.replace('GMT', 'UTC') : ''
}

/** Short zone name at `date`, e.g. "EST" or "GMT+9"; falls back to the IANA id. */
export function getZoneAbbreviation(date, timeZone) {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone,
    timeZoneName: 'short',
  })
  const part = formatter.formatToParts(date).find((p) => p.type === 'timeZoneName')
  return part ? part.value : timeZone
}

/** "hh:mm:ss" in `timeZone`, using a 12h or 24h clock. */
export function formatDigitalTime(date, timeZone, hourCycle /* '12' | '24' */) {
  return new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour12: hourCycle === '12',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).format(date)
}

/** Short date in `timeZone`, e.g. "Mon, Dec 2". */
export function formatDateLabel(date, timeZone) {
  return new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(date)
}

/** "HH:mm" (24h) for `date` in `timeZone`, matching <input type="time"> values. */
export function formatHHMM(date, timeZone) {
  const { hour, minute } = getZonedParts(date, timeZone)
  return `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`
}

/** The browser's IANA timezone, or 'UTC' if it cannot be detected. */
export function guessLocalTimeZone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone
  } catch {
    return 'UTC'
  }
}
