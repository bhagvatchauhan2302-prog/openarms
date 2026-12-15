import { collection, doc, getDocs, query, serverTimestamp, updateDoc, where } from 'firebase/firestore'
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

export function badgeProgress(summary, badges = BADGES) {
  return badges.map((badge) => {
    const value = summary[badge.measure] ?? 0
    return { ...badge, value: Math.min(value, badge.target), earned: value >= badge.target }
  })
}

export async function listBookedForAdmin() {
  const q = query(collection(db, 'bookings'), where('status', '==', 'booked'))
  const snap = await getDocs(q)
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
}

export async function markCompleted(bookingId) {
  await updateDoc(doc(db, 'bookings', bookingId), { status: 'completed', updatedAt: serverTimestamp() })
}