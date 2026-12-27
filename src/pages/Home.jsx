import { Link } from 'react-router-dom'
import Button from '../components/Button.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import { business } from '../data/business.js'
import { services } from '../data/services.js'

const popularServices = services.slice(0, 3)

const bookingSteps = [
  { title: 'Choose a service', text: 'Compare four packages with fixed prices.' },
  { title: 'Pick a time', text: 'Select an open hourly slot that suits you.' },
  { title: 'Bring your car', text: 'Arrive at your slot and show your booking reference.' },
]

function CarIllustration() {
  return (
    <svg viewBox="0 0 320 180" aria-hidden="true" className="w-full max-w-md justify-self-center">
      <path d="M70 62c-8 12-13 19-13 27a13 13 0 0 0 26 0c0-8-5-15-13-27zM160 6c-8 12-13 19-13 27a13 13 0 0 0 26 0c0-8-5-15-13-27zM250 50c-8 12-13 19-13 27a13 13 0 0 0 26 0c0-8-5-15-13-27z" className="fill-aqua" />
      <path d="M20 146v-22c0-9 6-15 15-17l53-9 30-29c5-5 11-7 18-7h54c8 0 15 3 20 9l25 28 48 8c10 2 17 9 17 19v20z" className="fill-white" />
      <path d="M108 98l21-20c3-3 6-4 10-4h16v24zM167 74h22c5 0 9 2 12 5l16 19h-50z" className="fill-navy" />
      <circle cx="88" cy="146" r="25" className="fill-navy stroke-aqua" strokeWidth="8" />
      <circle cx="236" cy="146" r="25" className="fill-navy stroke-aqua" strokeWidth="8" />
    </svg>
  )
}

export default function Home() {
  return (
    <>
      <title>ShineDrive | Car wash and detailing in Gombak</title>

      <section className="bg-navy text-white">
        <div className="page grid items-center gap-10 md:grid-cols-2">
          <div className="space-y-5">
            <h1>Car wash and detailing in Gombak</h1>
            <p className="text-lg">
              Choose a package, pick a time and book online. We serve {business.areas}.
            </p>
            <Button to="/booking">Book Now</Button>
          </div>
          <CarIllustration />
        </div>
      </section>

      <section className="page space-y-6">
        <h2>Popular services</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {popularServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
        <Link to="/services" className="text-link">
          See all services
        </Link>
      </section>

      <section className="bg-mist">
        <div className="page space-y-6">
          <h2>How booking works</h2>
          <ol className="grid gap-6 md:grid-cols-3">
            {bookingSteps.map((step, index) => (
              <li key={step.title} className="card space-y-2">
                <span className="flex size-10 items-center justify-center rounded-full bg-navy font-bold text-white">
                  {index + 1}
                </span>
                <h3>{step.title}</h3>
                <p className="text-slate">{step.text}</p>
              </li>
            ))}
          </ol>
          <Button to="/booking">Book Now</Button>
        </div>
      </section>
    </>
  )
}
