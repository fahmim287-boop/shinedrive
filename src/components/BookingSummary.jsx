import { getService } from '../data/services.js'

export default function BookingSummary({ booking }) {
  const service = getService(booking.serviceId)
  const rows = [
    ['Service', service.name],
    ['Price', `RM${service.price}`],
    ['Date', booking.date],
    ['Time', booking.time],
    ['Vehicle model', booking.vehicleModel],
    ['Plate number', booking.plateNumber],
    ['Name', booking.name],
    ['Phone', booking.phone],
    ['Email', booking.email],
  ]

  return (
    <dl className="divide-y divide-line">
      {rows.map(([label, value]) => (
        <div key={label} className="flex justify-between gap-4 py-3">
          <dt className="shrink-0 text-slate">{label}</dt>
          <dd className="min-w-0 text-right font-semibold break-words">{value}</dd>
        </div>
      ))}
    </dl>
  )
}
