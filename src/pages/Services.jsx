import ServiceCard from '../components/ServiceCard.jsx'
import { services } from '../data/services.js'

export default function Services() {
  return (
    <div className="page space-y-6">
      <title>Services | ShineDrive</title>
      <h1>Services and prices</h1>
      <p className="text-slate">Durations are samples and may vary with the size and condition of your car.</p>
      <h2 className="sr-only">All packages</h2>
      <div className="grid gap-6 sm:grid-cols-2">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </div>
  )
}
