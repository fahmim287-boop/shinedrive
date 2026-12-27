import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
  { to: '/booking', label: 'Book Now' },
]

function linkStyle({ isActive }) {
  return `block border-b-2 py-2 font-medium hover:text-aqua ${isActive ? 'border-aqua text-aqua' : 'border-transparent'}`
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const closeMenu = () => setIsOpen(false)

  return (
    <header className="bg-navy text-white">
      <nav aria-label="Main" className="mx-auto max-w-5xl px-4 py-3 md:flex md:items-center md:justify-between">
        <div className="flex items-center justify-between">
          <Link to="/" onClick={closeMenu} className="text-xl font-bold">
            Shine<span className="text-aqua">Drive</span>
          </Link>
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls="main-menu"
            onClick={() => setIsOpen(!isOpen)}
            className="cursor-pointer rounded-lg border border-slate px-4 py-2 font-medium md:hidden"
          >
            {isOpen ? 'Close' : 'Menu'}
          </button>
        </div>
        <ul id="main-menu" className={`${isOpen ? 'block' : 'hidden'} pt-3 md:flex md:gap-6 md:pt-0`}>
          {links.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} onClick={closeMenu} className={linkStyle}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
