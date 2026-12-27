import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'
import { auth, db } from '../firebase.js'

export function login(email, password) {
  return signInWithEmailAndPassword(auth, email, password)
}

export function logout() {
  return signOut(auth)
}

export function watchUser(onChange) {
  return onAuthStateChanged(auth, onChange)
}

export async function isAdmin(uid) {
  const admin = await getDoc(doc(db, 'admins', uid))
  return admin.exists()
}
