// toISOString() uses UTC, which gives the previous day in Malaysia before 8am.
export function formatDate(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

export function isPastSlot(date, time) {
  return new Date(`${date}T${time}`) <= new Date()
}
