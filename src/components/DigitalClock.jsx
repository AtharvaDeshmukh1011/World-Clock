import { useTime } from '../context/TimeContext'
import { formatDateLabel, formatDigitalTime } from '../utils/time'

// Time and date are both formatted in the card's own timezone.
export default function DigitalClock({ timeZone, hourCycle = '24' }) {
  const now = useTime()

  return (
    <div className="digital-clock">
      <span className="digital-clock__time">{formatDigitalTime(now, timeZone, hourCycle)}</span>
      <span className="digital-clock__date">{formatDateLabel(now, timeZone)}</span>
    </div>
  )
}
