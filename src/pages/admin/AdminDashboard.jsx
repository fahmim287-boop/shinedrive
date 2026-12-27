import { useEffect, useState } from 'react'
import Button from '../../components/Button.jsx'
import { getAnalytics } from '../../services/analytics.js'
import { logout } from '../../services/auth.js'
import { watchBookings } from '../../services/bookings.js'
import { getEnquiries } from '../../services/enquiries.js'
import { formatDate } from '../../utils/dates.js'
import BookingList from './BookingList.jsx'

function percentage(part, total) {
  return total ? `${Math.round((part / total) * 100)}%` : '-'
}

export default function AdminDashboard() {
  const [bookings, setBookings] = useState(null)
  const [enquiries, setEnquiries] = useState(null)
  const [analytics, setAnalytics] = useState(null)
  const [hasLoadError, setHasLoadError] = useState(false)

  useEffect(() => {
    const showError = () => setHasLoadError(true)
    getEnquiries().then(setEnquiries).catch(showError)
    getAnalytics().then(setAnalytics).catch(showError)
    return watchBookings(setBookings, showError)
  }, [])

  if (hasLoadError) {
    return (
      <p role="alert" className="error-text">
        Could not load the dashboard. Refresh the page to try again.
      </p>
    )
  }
  if (!bookings || !enquiries || !analytics) return <p>Loading dashboard...</p>

  const { visits, bookingStarts, averageRating } = analytics
  const completedCount = bookings.filter((booking) => booking.status === 'completed').length
  const kpis = [
    ['Visits', visits],
    ['Booking completion rate', percentage(bookings.length, bookingStarts)],
    ['Conversion rate', percentage(completedCount, visits)],
    ['Average rating', averageRating === null ? '-' : averageRating.toFixed(1)],
    ['Total enquiries', enquiries.length],
  ]

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1>Dashboard</h1>
        <Button variant="secondary" onClick={logout}>
          Log out
        </Button>
      </div>

      <dl className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        {kpis.map(([label, value]) => (
          <div key={label} className="card flex flex-col justify-between gap-2">
            <dt className="text-sm text-slate">{label}</dt>
            <dd className="text-3xl font-bold">{value}</dd>
          </div>
        ))}
      </dl>

      <BookingList bookings={bookings} />

      <section className="space-y-4">
        <h2>Enquiries</h2>
        {enquiries.length === 0 && <p className="text-slate">No enquiries yet.</p>}
        {enquiries.map((enquiry) => (
          <article key={enquiry.id} className="card space-y-2">
            <h3>{enquiry.name}</h3>
            <p className="text-sm break-words text-slate">
              {enquiry.email}, {formatDate(enquiry.createdAt.toDate())}
            </p>
            <p className="break-words whitespace-pre-line">{enquiry.message}</p>
          </article>
        ))}
      </section>
    </div>
  )
}
