import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore'
import { getService } from '../data/services.js'
import { db } from '../firebase.js'

export const SLOT_TAKEN = 'slot taken'

export function watchTakenTimes(date, onChange, onError) {
  const slotsOnDate = query(collection(db, 'slots'), where('date', '==', date))
  return onSnapshot(
    slotsOnDate,
    (snapshot) => onChange(snapshot.docs.map((slot) => slot.data().time)),
    onError,
  )
}

export async function createBooking(form) {
  const slotId = `${form.date}_${form.time}`
  const slotRef = doc(db, 'slots', slotId)
  const bookingRef = doc(collection(db, 'bookings'))
  const booking = {
    serviceId: form.serviceId,
    price: getService(form.serviceId).price,
    slotId,
    date: form.date,
    time: form.time,
    vehicleModel: form.vehicleModel.trim(),
    plateNumber: form.plateNumber.trim().toUpperCase(),
    name: form.name.trim(),
    phone: form.phone.trim(),
    email: form.email.trim(),
    status: 'pending',
  }

  try {
    await runTransaction(db, async (transaction) => {
      const slot = await transaction.get(slotRef)
      if (slot.exists()) throw new Error(SLOT_TAKEN)
      transaction.set(slotRef, { date: form.date, time: form.time, bookingId: bookingRef.id })
      transaction.set(bookingRef, { ...booking, createdAt: serverTimestamp() })
    })
  } catch (error) {
    // When two people submit together, the rules may reject the second write before it can retry.
    if (error.code === 'permission-denied' && (await getDoc(slotRef)).exists()) {
      throw new Error(SLOT_TAKEN, { cause: error })
    }
    throw error
  }

  return { ...booking, id: bookingRef.id }
}

export function watchBookings(onChange, onError) {
  // slotId is date_time, so this sorts by date and then by time.
  const sortedBookings = query(collection(db, 'bookings'), orderBy('slotId'))
  return onSnapshot(
    sortedBookings,
    (snapshot) => onChange(snapshot.docs.map((booking) => ({ ...booking.data(), id: booking.id }))),
    onError,
  )
}

export function updateBookingStatus(booking, status) {
  return updateDoc(doc(db, 'bookings', booking.id), { status })
}

export function cancelBooking(booking) {
  const batch = writeBatch(db)
  batch.update(doc(db, 'bookings', booking.id), { status: 'cancelled' })
  batch.delete(doc(db, 'slots', booking.slotId))
  return batch.commit()
}
