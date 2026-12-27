import { Link } from 'react-router-dom'

const policies = [
  {
    title: 'Booking changes',
    points: [
      'To change your date, time or service, contact us with your booking reference.',
      'Changes depend on which slots are still open.',
    ],
  },
  {
    title: 'Cancellations',
    points: [
      'To cancel, contact us with your booking reference. There is no cancellation fee.',
      'A cancelled booking cannot be restored, but you can make a new one.',
    ],
  },
  {
    title: 'Privacy',
    points: [
      'We use your name, phone, email and vehicle details only to manage your booking or enquiry.',
      'Only authorised staff can view these details. Other visitors see only which slots are taken.',
      'We count visits, started bookings and ratings without linking them to your name.',
    ],
  },
  {
    title: 'Service terms',
    points: [
      'A booking is pending until our staff confirm it.',
      'Please arrive at your booked time and remove valuables from your car.',
      'Durations are samples and depend on the size and condition of the car.',
      'This website is a university prototype and collects no real payment.',
    ],
  },
]

export default function Policies() {
  return (
    <div className="page space-y-6">
      <title>Policies | ShineDrive</title>
      <h1>Policies</h1>
      {policies.map((policy) => (
        <section key={policy.title} className="card space-y-3">
          <h2>{policy.title}</h2>
          <ul className="list-disc space-y-2 pl-5 marker:text-aqua">
            {policy.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>
      ))}
      <p>
        Questions?{' '}
        <Link to="/contact" className="text-link">
          Contact us
        </Link>
      </p>
    </div>
  )
}
