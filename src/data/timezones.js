// Fallback list for browsers without Intl.supportedValuesOf('timeZone').
// Also used to attach friendly city labels on top of raw IANA identifiers.
export const CURATED_TIMEZONES = [
  { timeZone: 'UTC', label: 'UTC' },
  { timeZone: 'Pacific/Honolulu', label: 'Honolulu' },
  { timeZone: 'America/Anchorage', label: 'Anchorage' },
  { timeZone: 'America/Los_Angeles', label: 'Los Angeles' },
  { timeZone: 'America/Vancouver', label: 'Vancouver' },
  { timeZone: 'America/Denver', label: 'Denver' },
  { timeZone: 'America/Phoenix', label: 'Phoenix' },
  { timeZone: 'America/Chicago', label: 'Chicago' },
  { timeZone: 'America/Mexico_City', label: 'Mexico City' },
  { timeZone: 'America/Havana', label: 'Havana' },
  { timeZone: 'America/Guatemala', label: 'Guatemala City' },
  { timeZone: 'America/Lima', label: 'Lima' },
  { timeZone: 'America/Bogota', label: 'Bogotá' },
  { timeZone: 'America/Panama', label: 'Panama' },
  { timeZone: 'America/Santiago', label: 'Santiago' },
  { timeZone: 'America/Caracas', label: 'Caracas' },
  { timeZone: 'America/La_Paz', label: 'La Paz' },
  { timeZone: 'America/New_York', label: 'New York' },
  { timeZone: 'America/Toronto', label: 'Toronto' },
  { timeZone: 'America/Halifax', label: 'Halifax' },
  { timeZone: 'America/Sao_Paulo', label: 'São Paulo' },
  { timeZone: 'America/Argentina/Buenos_Aires', label: 'Buenos Aires' },
  { timeZone: 'America/Montevideo', label: 'Montevideo' },
  { timeZone: 'Atlantic/Reykjavik', label: 'Reykjavik' },
  { timeZone: 'Atlantic/Azores', label: 'Azores' },
  { timeZone: 'Atlantic/Cape_Verde', label: 'Cape Verde' },
  { timeZone: 'Europe/London', label: 'London' },
  { timeZone: 'Europe/Lisbon', label: 'Lisbon' },
  { timeZone: 'Europe/Dublin', label: 'Dublin' },
  { timeZone: 'Europe/Paris', label: 'Paris' },
  { timeZone: 'Europe/Rome', label: 'Rome' },
  { timeZone: 'Europe/Madrid', label: 'Madrid' },
  { timeZone: 'Europe/Amsterdam', label: 'Amsterdam' },
  { timeZone: 'Europe/Brussels', label: 'Brussels' },
  { timeZone: 'Europe/Berlin', label: 'Berlin' },
  { timeZone: 'Europe/Stockholm', label: 'Stockholm' },
  { timeZone: 'Europe/Oslo', label: 'Oslo' },
  { timeZone: 'Europe/Copenhagen', label: 'Copenhagen' },
  { timeZone: 'Europe/Zurich', label: 'Zurich' },
  { timeZone: 'Europe/Vienna', label: 'Vienna' },
  { timeZone: 'Europe/Prague', label: 'Prague' },
  { timeZone: 'Europe/Warsaw', label: 'Warsaw' },
  { timeZone: 'Europe/Budapest', label: 'Budapest' },
  { timeZone: 'Europe/Belgrade', label: 'Belgrade' },
  { timeZone: 'Europe/Athens', label: 'Athens' },
  { timeZone: 'Europe/Helsinki', label: 'Helsinki' },
  { timeZone: 'Europe/Bucharest', label: 'Bucharest' },
  { timeZone: 'Europe/Sofia', label: 'Sofia' },
  { timeZone: 'Europe/Istanbul', label: 'Istanbul' },
  { timeZone: 'Asia/Jerusalem', label: 'Jerusalem' },
  { timeZone: 'Europe/Moscow', label: 'Moscow' },
  { timeZone: 'Asia/Riyadh', label: 'Riyadh' },
  { timeZone: 'Asia/Baghdad', label: 'Baghdad' },
  { timeZone: 'Asia/Kuwait', label: 'Kuwait City' },
  { timeZone: 'Asia/Tehran', label: 'Tehran' },
  { timeZone: 'Asia/Kabul', label: 'Kabul' },
  { timeZone: 'Africa/Cairo', label: 'Cairo' },
  { timeZone: 'Africa/Khartoum', label: 'Khartoum' },
  { timeZone: 'Africa/Nairobi', label: 'Nairobi' },
  { timeZone: 'Africa/Addis_Ababa', label: 'Addis Ababa' },
  { timeZone: 'Africa/Dar_es_Salaam', label: 'Dar es Salaam' },
  { timeZone: 'Africa/Lagos', label: 'Lagos' },
  { timeZone: 'Africa/Kinshasa', label: 'Kinshasa' },
  { timeZone: 'Africa/Casablanca', label: 'Casablanca' },
  { timeZone: 'Africa/Tunis', label: 'Tunis' },
  { timeZone: 'Africa/Algiers', label: 'Algiers' },
  { timeZone: 'Africa/Accra', label: 'Accra' },
  { timeZone: 'Africa/Johannesburg', label: 'Johannesburg' },
  { timeZone: 'Asia/Dubai', label: 'Dubai' },
  { timeZone: 'Asia/Baku', label: 'Baku' },
  { timeZone: 'Asia/Qatar', label: 'Doha' },
  { timeZone: 'Asia/Karachi', label: 'Karachi' },
  { timeZone: 'Asia/Tashkent', label: 'Tashkent' },
  { timeZone: 'Asia/Almaty', label: 'Almaty' },
  { timeZone: 'Asia/Kolkata', label: 'Mumbai / Delhi' },
  { timeZone: 'Asia/Kathmandu', label: 'Kathmandu' },
  { timeZone: 'Asia/Colombo', label: 'Colombo' },
  { timeZone: 'Asia/Dhaka', label: 'Dhaka' },
  { timeZone: 'Asia/Novosibirsk', label: 'Novosibirsk' },
  { timeZone: 'Asia/Bangkok', label: 'Bangkok' },
  { timeZone: 'Asia/Ho_Chi_Minh', label: 'Ho Chi Minh City' },
  { timeZone: 'Asia/Jakarta', label: 'Jakarta' },
  { timeZone: 'Asia/Singapore', label: 'Singapore' },
  { timeZone: 'Asia/Kuala_Lumpur', label: 'Kuala Lumpur' },
  { timeZone: 'Asia/Hong_Kong', label: 'Hong Kong' },
  { timeZone: 'Asia/Manila', label: 'Manila' },
  { timeZone: 'Asia/Shanghai', label: 'Shanghai' },
  { timeZone: 'Asia/Taipei', label: 'Taipei' },
  { timeZone: 'Asia/Ulaanbaatar', label: 'Ulaanbaatar' },
  { timeZone: 'Asia/Tokyo', label: 'Tokyo' },
  { timeZone: 'Asia/Seoul', label: 'Seoul' },
  { timeZone: 'Asia/Vladivostok', label: 'Vladivostok' },
  { timeZone: 'Australia/Perth', label: 'Perth' },
  { timeZone: 'Australia/Adelaide', label: 'Adelaide' },
  { timeZone: 'Australia/Darwin', label: 'Darwin' },
  { timeZone: 'Australia/Brisbane', label: 'Brisbane' },
  { timeZone: 'Pacific/Guam', label: 'Guam' },
  { timeZone: 'Pacific/Port_Moresby', label: 'Port Moresby' },
  { timeZone: 'Australia/Sydney', label: 'Sydney' },
  { timeZone: 'Australia/Melbourne', label: 'Melbourne' },
  { timeZone: 'Australia/Hobart', label: 'Hobart' },
  { timeZone: 'Pacific/Auckland', label: 'Auckland' },
  { timeZone: 'Pacific/Fiji', label: 'Fiji' },
  { timeZone: 'Pacific/Tongatapu', label: 'Tonga' },
]

// e.g. 'America/New_York' -> 'New York'
function cityLabelFromZone(zone) {
  const city = zone.split('/').pop() ?? zone
  return city.replace(/_/g, ' ')
}

/** Every IANA zone the browser knows, each with a city label. */
export function getAvailableTimeZones() {
  if (typeof Intl.supportedValuesOf === 'function') {
    try {
      return Intl.supportedValuesOf('timeZone').map((timeZone) => ({
        timeZone,
        label: cityLabelFromZone(timeZone),
      }))
    } catch {
      // fall through to curated list
    }
  }
  return CURATED_TIMEZONES
}

// Clocks shown on first visit, before the user customizes the grid.
export const DEFAULT_ZONE_IDS = [
  'America/New_York',
  'Europe/London',
  'Asia/Kolkata',
  'Asia/Tokyo',
]
