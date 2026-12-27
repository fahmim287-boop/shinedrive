import Button from '../components/Button.jsx'

export default function NotFound() {
  return (
    <div className="page space-y-6">
      <title>Page not found | ShineDrive</title>
      <h1>Page not found</h1>
      <p className="text-slate">The page you are looking for does not exist or has moved.</p>
      <Button to="/">Go to the home page</Button>
    </div>
  )
}
