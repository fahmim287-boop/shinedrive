import { useEffect, useState } from 'react'
import { isAdmin, logout, watchUser } from '../services/auth.js'
import AdminDashboard from './admin/AdminDashboard.jsx'
import AdminLogin from './admin/AdminLogin.jsx'

export default function Admin() {
  const [status, setStatus] = useState('checking')
  const [accessError, setAccessError] = useState('')

  useEffect(
    () =>
      watchUser(async (user) => {
        if (!user) {
          setStatus('signedOut')
          return
        }
        setStatus('checking')
        setAccessError('')
        try {
          if (await isAdmin(user.uid)) {
            setStatus('admin')
            return
          }
          setAccessError('Not authorised')
        } catch {
          setAccessError('Could not check your access. Please try again.')
        }
        logout()
      }),
    [],
  )

  return (
    <div className="page space-y-6">
      <title>Staff | ShineDrive</title>
      {status === 'checking' && <p>Checking access...</p>}
      {status === 'signedOut' && <AdminLogin accessError={accessError} />}
      {status === 'admin' && <AdminDashboard />}
    </div>
  )
}
