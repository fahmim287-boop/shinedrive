import { Link } from 'react-router-dom'

const variants = {
  primary: 'border-aqua bg-aqua text-navy hover:brightness-95',
  secondary: 'border-line bg-white text-navy hover:bg-mist',
}

export default function Button({ to, variant = 'primary', ...props }) {
  const className = `inline-block cursor-pointer rounded-lg border px-5 py-3 text-center font-semibold disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]}`

  return to ? (
    <Link to={to} className={className} {...props} />
  ) : (
    <button type="button" className={className} {...props} />
  )
}
