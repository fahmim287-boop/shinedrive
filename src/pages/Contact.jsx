import { useState } from 'react'
import Button from '../components/Button.jsx'
import FormField from '../components/FormField.jsx'
import { business } from '../data/business.js'
import { sendEnquiry } from '../services/enquiries.js'
import { emailError, hasErrors, requiredError } from '../utils/validation.js'

const emptyForm = { name: '', email: '', message: '' }

const contactDetails = [
  ['Phone', business.phone],
  ['Email', business.email],
  ['Address', business.address],
  ['Hours', business.hours],
  ['Areas', business.areas],
]

export default function Contact() {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const newErrors = {
      name: requiredError(form.name, 'Enter your name.'),
      email: emailError(form.email),
      message: requiredError(form.message, 'Enter your message.'),
    }
    setErrors(newErrors)
    if (hasErrors(newErrors)) return

    setStatus('saving')
    try {
      await sendEnquiry(form)
      setForm(emptyForm)
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  function fieldProps(name) {
    return { name, value: form[name], error: errors[name], onChange: handleChange }
  }

  return (
    <div className="page space-y-6">
      <title>Contact | ShineDrive</title>
      <h1>Contact us</h1>
      <div className="grid items-start gap-6 md:grid-cols-2">
        <section className="card space-y-4">
          <h2>Contact details</h2>
          <dl className="space-y-3">
            {contactDetails.map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm text-slate">{label}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
        <form onSubmit={handleSubmit} noValidate className="card space-y-4">
          <h2>Send an enquiry</h2>
          <FormField label="Name" maxLength={80} autoComplete="name" {...fieldProps('name')} />
          <FormField label="Email" type="email" maxLength={120} autoComplete="email" {...fieldProps('email')} />
          <FormField label="Message" as="textarea" rows={5} maxLength={1000} {...fieldProps('message')} />
          <Button type="submit" disabled={status === 'saving'}>
            {status === 'saving' ? 'Sending...' : 'Send enquiry'}
          </Button>
          {status === 'sent' && (
            <p role="status" className="font-semibold">
              Thank you. Your enquiry was sent.
            </p>
          )}
          {status === 'failed' && (
            <p role="alert" className="error-text">
              Your enquiry was not sent. Please try again.
            </p>
          )}
        </form>
      </div>
    </div>
  )
}
