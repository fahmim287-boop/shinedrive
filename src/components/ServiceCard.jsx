import Button from './Button.jsx'

export default function ServiceCard({ service }) {
  return (
    <article className="card flex flex-col gap-3">
      <h3>{service.name}</h3>
      <p className="text-3xl font-bold">RM{service.price}</p>
      <p className="text-sm text-slate">Sample duration: {service.duration}</p>
      <p className="flex-1 text-slate">{service.description}</p>
      <Button to={`/services/${service.id}`} variant="secondary" aria-label={`View details of ${service.name}`}>
        View details
      </Button>
    </article>
  )
}
