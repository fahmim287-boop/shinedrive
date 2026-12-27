import { Link, useParams } from 'react-router-dom'
import Button from '../components/Button.jsx'
import { getService } from '../data/services.js'
import NotFound from './NotFound.jsx'

export default function ServiceDetails() {
  const { id } = useParams()
  const service = getService(id)

  if (!service) return <NotFound />

  return (
    <div className="page space-y-6">
      <title>{`${service.name} | ShineDrive`}</title>
      <Link to="/services" className="text-link">
        All services
      </Link>
      <h1>{service.name}</h1>
      <p className="text-lg text-slate">{service.description}</p>
      <div className="grid gap-6 md:grid-cols-2">
        <section className="card space-y-3">
          <h2>What is included</h2>
          <ul className="list-disc space-y-2 pl-5 marker:text-aqua">
            {service.includes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section className="card space-y-3">
          <h2>Price</h2>
          <p className="text-3xl font-bold">RM{service.price}</p>
          <p className="text-slate">Sample duration: {service.duration}</p>
          <Button to={`/booking?service=${service.id}`}>Book this service</Button>
        </section>
      </div>
    </div>
  )
}
