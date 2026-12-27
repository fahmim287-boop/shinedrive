import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import BookingSummary from '../components/BookingSummary.jsx'
import Button from '../components/Button.jsx'
import FormField from '../components/FormField.jsx'
import { logEvent } from '../services/analytics.js'
import { createBooking, SLOT_TAKEN } from '../services/bookings.js'
import { hasErrors, validateStep } from '../utils/validation.js'
import ServiceStep from './booking/ServiceStep.jsx'
import TimeStep from './booking/TimeStep.jsx'

const steps = [
  { id: 'service', title: 'Choose a service' },
  { id: 'vehicle', title: 'Vehicle details' },
  { id: 'time', title: 'Date and time' },
  { id: 'contact', title: 'Your details' },
  { id: 'review', title: 'Review your booking' },
]
const timeStepIndex = steps.findIndex((step) => step.id === 'time')

export default function Booking() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [stepIndex, setStepIndex] = useState(0)
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const [form, setForm] = useState({
    serviceId: searchParams.get('service') ?? '',
    vehicleModel: '',
    plateNumber: '',
    date: '',
    time: '',
    name: '',
    phone: '',
    email: '',
  })
  const step = steps[stepIndex]

  useEffect(() => {
    logEvent('booking_start')
  }, [])

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({
      ...current,
      [name]: value,
      ...(name === 'date' && { time: '' }),
    }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  function goToStep(index, newErrors = {}) {
    setErrors(newErrors)
    setSubmitError('')
    setStepIndex(index)
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (step.id === 'review') {
      submitBooking()
      return
    }
    const stepErrors = validateStep(step.id, form)
    if (hasErrors(stepErrors)) setErrors(stepErrors)
    else goToStep(stepIndex + 1)
  }

  async function submitBooking() {
    // The chosen time may have passed while the review step was open.
    const timeErrors = validateStep('time', form)
    if (hasErrors(timeErrors)) {
      goToStep(timeStepIndex, timeErrors)
      return
    }

    setIsSaving(true)
    setSubmitError('')
    try {
      const booking = await createBooking(form)
      navigate('/confirmation', { replace: true, state: booking })
    } catch (error) {
      setIsSaving(false)
      if (error.message === SLOT_TAKEN) {
        setForm((current) => ({ ...current, time: '' }))
        goToStep(timeStepIndex, { time: `Sorry, ${form.time} was just booked. Choose another slot.` })
      } else {
        setSubmitError('Your booking was not saved. Check your connection and try again.')
      }
    }
  }

  function fieldProps(name) {
    return { name, value: form[name], error: errors[name], onChange: handleChange }
  }

  return (
    <div className="page max-w-2xl space-y-6">
      <title>Book a service | ShineDrive</title>
      <h1>Book a service</h1>
      <p className="rounded-lg bg-mist p-4 font-medium">
        Prototype: no real payment is collected. Please use sample details.
      </p>

      <form onSubmit={handleSubmit} noValidate className="card space-y-6">
        <div className="space-y-2" aria-live="polite">
          <p className="text-sm text-slate">
            Step {stepIndex + 1} of {steps.length}
          </p>
          <div className="h-2 rounded-full bg-line">
            <div
              className="h-2 rounded-full bg-aqua"
              style={{ width: `${((stepIndex + 1) / steps.length) * 100}%` }}
            />
          </div>
          <h2>{step.title}</h2>
        </div>

        {step.id === 'service' && (
          <ServiceStep serviceId={form.serviceId} error={errors.serviceId} onChange={handleChange} />
        )}

        {step.id === 'vehicle' && (
          <>
            <FormField label="Vehicle model" maxLength={60} placeholder="Perodua Myvi" {...fieldProps('vehicleModel')} />
            <FormField label="Plate number" maxLength={15} placeholder="ABC 1234" {...fieldProps('plateNumber')} />
          </>
        )}

        {step.id === 'time' && (
          <TimeStep date={form.date} time={form.time} errors={errors} onChange={handleChange} />
        )}

        {step.id === 'contact' && (
          <>
            <FormField label="Name" maxLength={80} autoComplete="name" {...fieldProps('name')} />
            <FormField label="Phone" type="tel" maxLength={20} autoComplete="tel" {...fieldProps('phone')} />
            <FormField label="Email" type="email" maxLength={120} autoComplete="email" {...fieldProps('email')} />
          </>
        )}

        {step.id === 'review' && <BookingSummary booking={form} />}

        {submitError && (
          <p role="alert" className="error-text">
            {submitError}
          </p>
        )}

        <div className="flex justify-between gap-4">
          {stepIndex > 0 && (
            <Button variant="secondary" disabled={isSaving} onClick={() => goToStep(stepIndex - 1)}>
              Back
            </Button>
          )}
          <Button type="submit" disabled={isSaving}>
            {step.id !== 'review' && 'Next'}
            {step.id === 'review' && (isSaving ? 'Saving...' : 'Submit booking')}
          </Button>
        </div>
      </form>
    </div>
  )
}
