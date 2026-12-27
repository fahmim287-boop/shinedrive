import { services } from '../../data/services.js'

export default function ServiceStep({ serviceId, error, onChange }) {
  return (
    <fieldset className="space-y-3" aria-describedby={error ? 'serviceId-error' : undefined}>
      <legend className="sr-only">Service</legend>
      {services.map((service) => (
        <label key={service.id} className="relative block cursor-pointer">
          <input
            type="radio"
            name="serviceId"
            value={service.id}
            checked={serviceId === service.id}
            onChange={onChange}
            className="peer sr-only"
          />
          <span className="focus-target flex justify-between gap-4 rounded-lg border border-line p-4 peer-checked:border-navy peer-checked:bg-navy peer-checked:text-white">
            <span>
              <span className="block font-semibold">{service.name}</span>
              <span className="block text-sm">Sample duration: {service.duration}</span>
            </span>
            <span className="font-bold">RM{service.price}</span>
          </span>
        </label>
      ))}
      {error && (
        <p id="serviceId-error" className="error-text">
          {error}
        </p>
      )}
    </fieldset>
  )
}
