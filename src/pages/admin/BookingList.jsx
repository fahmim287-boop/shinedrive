import { useState } from 'react'
import FormField from '../../components/FormField.jsx'
import { getService } from '../../data/services.js'
import { cancelBooking, updateBookingStatus } from '../../services/bookings.js'

const statuses = ['pending', 'confirmed', 'completed', 'cancelled']

const statusOptions = statuses.map((status) => (
  <option key={status} value={status}>
    {status}
  </option>
))

export default function BookingList({ bookings }) {
  const [filter, setFilter] = useState('all')
  const [updateError, setUpdateError] = useState('')
  const visibleBookings = bookings.filter((booking) => filter === 'all' || booking.status === filter)

  async function handleStatusChange(booking, status) {
    const isCancelling = status === 'cancelled'
    if (isCancelling && !window.confirm('Cancel this booking? This cannot be undone.')) return

    setUpdateError('')
    try {
      await (isCancelling ? cancelBooking(booking) : updateBookingStatus(booking, status))
    } catch {
      setUpdateError('The status was not changed. Please try again.')
    }
  }

  return (
    <section className="space-y-4">
      <h2>Bookings</h2>
      <div className="max-w-xs">
        <FormField
          label="Filter by status"
          name="filter"
          as="select"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        >
          <option value="all">all</option>
          {statusOptions}
        </FormField>
      </div>
      {updateError && (
        <p role="alert" className="error-text">
          {updateError}
        </p>
      )}
      {visibleBookings.length === 0 && <p className="text-slate">No bookings to show.</p>}
      {visibleBookings.map((booking) => (
        <article key={booking.id} className="card grid gap-4 md:grid-cols-3">
          <div className="min-w-0 space-y-1">
            <h3>
              {booking.date}, {booking.time}
            </h3>
            <p>
              {getService(booking.serviceId).name}, RM{booking.price}
            </p>
            <p className="text-sm break-all text-slate">Reference: {booking.id}</p>
          </div>
          <div className="min-w-0 space-y-1 break-words">
            <p className="font-semibold">{booking.name}</p>
            <p>{booking.phone}</p>
            <p>{booking.email}</p>
            <p>
              {booking.vehicleModel}, {booking.plateNumber}
            </p>
          </div>
          {booking.status === 'cancelled' ? (
            <p className="font-semibold">Status: cancelled</p>
          ) : (
            <FormField
              label="Status"
              name={`status-${booking.id}`}
              as="select"
              value={booking.status}
              onChange={(event) => handleStatusChange(booking, event.target.value)}
            >
              {statusOptions}
            </FormField>
          )}
        </article>
      ))}
    </section>
  )
}
