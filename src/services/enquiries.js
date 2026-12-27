import { addDoc, collection, getDocs, orderBy, query, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase.js'

const enquiries = collection(db, 'enquiries')

export function sendEnquiry({ name, email, message }) {
  return addDoc(enquiries, {
    name: name.trim(),
    email: email.trim(),
    message: message.trim(),
    createdAt: serverTimestamp(),
  })
}

export async function getEnquiries() {
  const snapshot = await getDocs(query(enquiries, orderBy('createdAt', 'desc')))
  return snapshot.docs.map((enquiry) => ({ ...enquiry.data(), id: enquiry.id }))
}
