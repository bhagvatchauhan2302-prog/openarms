// Volunteer profile: skills and weekly availability (EX-01.3, EX-01.4).
// Availability uses the same day + band format as the matching function.
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore'
import { db } from './firebase.js'

export const SKILLS = [
  'Admin',
  'Cooking',
  'Driving',
  'Event support',
  'First aid',
  'Fundraising',
  'Gardening',
  'IT support',
  'Languages',
  'Tutoring',
]
export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
export const BANDS = ['morning', 'afternoon', 'evening']

// Turn one day + band slot on or off. Returns a new list; never changes the input.
export function toggleSlot(availability, day, band) {
  const exists = availability.some((s) => s.day === day && s.band === band)
  return exists
    ? availability.filter((s) => !(s.day === day && s.band === band))
    : [...availability, { day, band }]
}

export function hasSlot(availability, day, band) {
  return availability.some((s) => s.day === day && s.band === band)
}

// Turn a skill on or off. Returns a new list.
export function toggleSkill(skills, skill) {
  return skills.includes(skill) ? skills.filter((s) => s !== skill) : [...skills, skill]
}

export async function createProfile(uid, { name, email }) {
  await setDoc(doc(db, 'users', uid), {
    name,
    email,
    role: 'volunteer',
    skills: [],
    availability: [],
    createdAt: serverTimestamp(),
  })
}

export async function getProfile(uid) {
  const snap = await getDoc(doc(db, 'users', uid))
  return snap.exists() ? snap.data() : null
}

export async function saveProfile(uid, { skills, availability }) {
  await setDoc(
    doc(db, 'users', uid),
    { skills, availability, updatedAt: serverTimestamp() },
    { merge: true },
  )
}
