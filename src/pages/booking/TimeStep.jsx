import { useState } from 'react'
import FormField from '../../components/FormField.jsx'
import { formatDate } from '../../utils/dates.js'
import SlotPicker from './SlotPicker.jsx'

export default function TimeStep({ date, time, errors, onChange }) {
  const [today] = useState(() => formatDate(new Date()))

  return (
    <>
      <FormField label="Date" name="date" type="date" min={today} value={date} error={errors.date} onChange={onChange} />
      <fieldset aria-describedby={errors.time ? 'time-error' : undefined}>
        <legend className="mb-2 font-semibold">Arrival time</legend>
        {date >= today ? (
          <SlotPicker key={date} date={date} time={time} onChange={onChange} />
        ) : (
          <p className="text-slate">Choose a date to see the time slots.</p>
        )}
        {errors.time && (
          <p id="time-error" role="alert" className="error-text mt-2">
            {errors.time}
          </p>
        )}
      </fieldset>
    </>
  )
}
