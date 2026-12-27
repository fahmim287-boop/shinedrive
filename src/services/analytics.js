import {
  addDoc,
  average,
  collection,
  getAggregateFromServer,
  getCountFromServer,
  query,
  serverTimestamp,
  where,
} from 'firebase/firestore'
import { db } from '../firebase.js'

const events = collection(db, 'events')
const feedback = collection(db, 'feedback')

export async function logEvent(type) {
  const storageKey = `logged_${type}`
  try {
    if (sessionStorage.getItem(storageKey)) return
    sessionStorage.setItem(storageKey, 'true')
    await addDoc(events, { type, createdAt: serverTimestamp() })
  } catch {
    // Analytics is optional, so a failed event must not affect the visitor.
  }
}

export function sendRating(rating) {
  return addDoc(feedback, { rating, createdAt: serverTimestamp() })
}

async function countEvents(type) {
  const snapshot = await getCountFromServer(query(events, where('type', '==', type)))
  return snapshot.data().count
}

export async function getAnalytics() {
  const [visits, bookingStarts, ratings] = await Promise.all([
    countEvents('visit'),
    countEvents('booking_start'),
    getAggregateFromServer(feedback, { average: average('rating') }),
  ])
  return { visits, bookingStarts, averageRating: ratings.data().average }
}
