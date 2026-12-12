// Thin wrapper around Firebase Authentication, so screens can be tested
// without a real Firebase project.
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
} from 'firebase/auth'
import { auth } from './firebase.js'
import { createProfile } from './profile.js'

export async function signUp({ name, email, password }) {
  const cred = await createUserWithEmailAndPassword(auth, email, password)
  await updateProfile(cred.user, { displayName: name })
  await createProfile(cred.user.uid, { name, email })
  return cred.user
}

export function logIn({ email, password }) {
  return signInWithEmailAndPassword(auth, email, password)
}

export function logOut() {
  return signOut(auth)
}

export function resetPassword({ email }) {
  return sendPasswordResetEmail(auth, email)
}

// Turn Firebase error codes into messages a volunteer can act on.
export function friendlyError(error) {
  const code = error?.code ?? ''
  if (code === 'auth/email-already-in-use') return 'An account with this email already exists.'
  if (
    code === 'auth/invalid-credential' ||
    code === 'auth/wrong-password' ||
    code === 'auth/user-not-found'
  )
    return 'Email or password is not correct.'
  if (code === 'auth/too-many-requests')
    return 'Too many attempts. Please wait a moment and try again.'
  if (code === 'auth/network-request-failed')
    return 'No connection. Check your internet and try again.'
  return 'Something went wrong. Please try again.'
}
