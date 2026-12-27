import { getService } from '../data/services.js'
import { formatDate, isPastSlot } from './dates.js'

export function requiredError(value, message) {
  return value.trim() ? '' : message
}

export function emailError(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ? '' : 'Enter a valid email, such as ali@example.com.'
}

function phoneError(phone) {
  return /^\+?\d[\d -]{7,14}$/.test(phone.trim()) ? '' : 'Enter a valid phone number, such as 012-345 6789.'
}

function dateError(date) {
  if (!date) return 'Choose a date.'
  return date < formatDate(new Date()) ? 'Choose today or a later date.' : ''
}

function timeError(date, time) {
  if (!time) return 'Choose a time slot.'
  return isPastSlot(date, time) ? 'This time has passed. Choose a later slot.' : ''
}

const stepValidators = {
  service: (form) => ({
    serviceId: getService(form.serviceId) ? '' : 'Choose a service.',
  }),
  vehicle: (form) => ({
    vehicleModel: requiredError(form.vehicleModel, 'Enter your vehicle model.'),
    plateNumber: requiredError(form.plateNumber, 'Enter your plate number.'),
  }),
  time: (form) => ({
    date: dateError(form.date),
    time: timeError(form.date, form.time),
  }),
  contact: (form) => ({
    name: requiredError(form.name, 'Enter your name.'),
    phone: phoneError(form.phone),
    email: emailError(form.email),
  }),
}

export function validateStep(stepId, form) {
  return stepValidators[stepId](form)
}

export function hasErrors(errors) {
  return Object.values(errors).some(Boolean)
}
