import { Link } from 'react-router-dom'
import { business } from '../data/business.js'

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-5xl gap-6 px-4 py-8 text-sm sm:grid-cols-2">
        <div className="space-y-1">
          <p className="text-base font-bold">ShineDrive</p>
          <p>Serving {business.areas}</p>
          <p>{business.hours}</p>
        </div>
        <div className="space-y-1 sm:text-right">
          <p>{business.phone}</p>
          <p>{business.email}</p>
          <Link to="/policies" className="text-link">
            Policies
          </Link>
        </div>
        <p className="sm:col-span-2">University prototype. No real payments are taken.</p>
      </div>
    </footer>
  )
}
