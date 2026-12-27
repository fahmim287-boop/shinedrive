import { useEffect, useState } from 'react'
import { timeSlots } from '../../data/business.js'
import { watchTakenTimes } from '../../services/bookings.js'
import { isPastSlot } from '../../utils/dates.js'

export default function SlotPicker({ date, time, onChange }) {
  const [takenTimes, setTakenTimes] = useState(null)
  const [hasLoadError, setHasLoadError] = useState(false)

  useEffect(() => watchTakenTimes(date, setTakenTimes, () => setHasLoadError(true)), [date])

  if (hasLoadError) {
    return <p className="error-text">Could not load the time slots. Refresh the page to try again.</p>
  }
  if (!takenTimes) return <p className="text-slate">Loading time slots...</p>

  const isUnavailable = (slot) => takenTimes.includes(slot) || isPastSlot(date, slot)

  return (
    <>
      <div className="grid grid-cols-3 gap-3">
        {timeSlots.map((slot) => (
          <label key={slot} className="relative">
            <input
              type="radio"
              name="time"
              value={slot}
              checked={time === slot}
              disabled={isUnavailable(slot)}
              onChange={onChange}
              className="peer sr-only"
            />
            <span className="focus-target block cursor-pointer rounded-lg border border-slate py-3 text-center font-semibold peer-checked:bg-navy peer-checked:text-white peer-disabled:cursor-not-allowed peer-disabled:border-line peer-disabled:bg-mist peer-disabled:text-slate peer-disabled:line-through">
              {slot}
            </span>
          </label>
        ))}
      </div>
      <p className="mt-2 text-sm text-slate">
        {timeSlots.every(isUnavailable)
          ? 'No slots are left on this date. Choose another date.'
          : 'Crossed-out slots are not available.'}
      </p>
    </>
  )
}
