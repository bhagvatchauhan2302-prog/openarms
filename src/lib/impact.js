// Hours, impact and badges (EX-04). Only completed shifts count.
import {
  collection,
  doc,
  getDocs,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore'
import { db } from './firebase.js'
import { shiftHours } from './opportunities.js'
import { BADGES } from '../config/badges.js'

export function impactSummary(bookings) {
  const done = bookings.filter((b) => b.status === 'completed')
  return {
    shifts: done.length,
    hours: done.reduce((sum, b) => sum + shiftHours(b.shift), 0),
    organisations: new Set(done.map((b) => b.organisation)).size,
    completed: done,
  }
}

// Every badge with whether it is earned and how far along the volunteer is.
export function badgeProgress(summary, badges = BADGES) {
  return badges.map((badge) => {
    const value = summary[badge.measure] ?? 0
    return {
      ...badge,
      value: Math.min(value, badge.target),
      earned: value >= badge.target,
    }
  })
}

// Admin stand-in for attendance until organisations can confirm it (EX-08).
export async function listBookedForAdmin() {
  const q = query(collection(db, 'bookings'), where('status', '==', 'booked'))
  const snap = await getDocs(q)
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
}

export async function markCompleted(bookingId) {
  await updateDoc(doc(db, 'bookings', bookingId), {
    status: 'completed',
    updatedAt: serverTimestamp(),
  })
}
