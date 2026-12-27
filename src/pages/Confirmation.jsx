import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import BookingSummary from '../components/BookingSummary.jsx'
import Button from '../components/Button.jsx'
import { sendRating } from '../services/analytics.js'

const ratings = [1, 2, 3, 4, 5]

function RatingForm() {
  const [status, setStatus] = useState('idle')

  async function handleRating(rating) {
    setStatus('saving')
    try {
      await sendRating(rating)
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <section className="card space-y-3">
      <h2>Rate your booking experience</h2>
      <p className="text-slate">Optional. 1 is poor and 5 is excellent.</p>
      {status === 'sent' ? (
        <p role="status" className="font-semibold">
          Thank you for your rating.
        </p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {ratings.map((rating) => (
            <Button
              key={rating}
              variant="secondary"
              aria-label={`Rate ${rating} out of 5`}
              disabled={status === 'saving'}
              onClick={() => handleRating(rating)}
            >
              {rating}
            </Button>
          ))}
        </div>
      )}
      {status === 'failed' && (
        <p role="alert" className="error-text">
          Your rating was not sent. Please try again.
        </p>
      )}
    </section>
  )
}

export default function Confirmation() {
  const { state: booking } = useLocation()

  if (!booking) {
    return (
      <div className="page max-w-2xl space-y-6">
        <title>No booking to show | ShineDrive</title>
        <h1>No booking to show</h1>
        <p className="text-slate">Your confirmation appears here after you submit a booking.</p>
        <Button to="/booking">Go to booking</Button>
      </div>
    )
  }

  return (
    <div className="page max-w-2xl space-y-6">
      <title>Booking received | ShineDrive</title>
      <h1>Booking received</h1>
      <p className="text-slate">
        Thank you, {booking.name}. Your booking is pending until our staff confirm it. Please save your reference.
      </p>
      <section className="card space-y-3">
        <h2>Booking reference</h2>
        <p className="rounded-lg bg-mist p-4 text-lg font-bold break-all">{booking.id}</p>
        <BookingSummary booking={booking} />
      </section>
      <RatingForm />
    </div>
  )
}
