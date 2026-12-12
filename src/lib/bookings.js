// Booking and schedule (EX-03).
// The rules (full, double booking, clash) are pure functions so they can be unit tested.
// The capacity check also runs inside a Firestore transaction, so two people cannot
// take the last place at the same time.
import {
  collection,
  doc,
  getDocs,
  query,
  runTransaction,
  serverTimestamp,
  where,
} from 'firebase/firestore'
import { db } from './firebase.js'
import { DAYS } from './profile.js'

export const bookingId = (opportunityId, uid) => `${opportunityId}_${uid}`

// Two shifts clash if they are on the same day and their times overlap.
export function shiftsOverlap(a, b) {
  return a.day === b.day && a.start < b.end && b.start < a.end
}

// Returns the first booked shift that clashes with this one, or null.
export function findClash(myBookings, opportunity) {
  return (
    myBookings.find(
      (b) =>
        b.status === 'booked' &&
        b.opportunityId !== opportunity.id &&
        shiftsOverlap(b.shift, opportunity.shift),
    ) ?? null
  )
}

export function placesLeft(opportunity) {
  return Math.max(0, (opportunity.capacity ?? 0) - (opportunity.booked ?? 0))
}

// What the booking button on a card should show.
export function bookingState(myBookings, opportunity) {
  const mine = myBookings.find((b) => b.opportunityId === opportunity.id && b.status === 'booked')
  if (mine) return { kind: 'booked' }
  if (placesLeft(opportunity) === 0) return { kind: 'full' }
  const clash = findClash(myBookings, opportunity)
  if (clash) return { kind: 'clash', with: clash.title }
  return { kind: 'open', placesLeft: placesLeft(opportunity) }
}

// Schedule order: Monday first, then by start time.
export function sortByShift(bookings) {
  return [...bookings].sort(
    (a, b) =>
      DAYS.indexOf(a.shift.day) - DAYS.indexOf(b.shift.day) || a.shift.start - b.shift.start,
  )
}

export async function listMyBookings(uid) {
  const q = query(collection(db, 'bookings'), where('uid', '==', uid))
  const snap = await getDocs(q)
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
}

export class BookingError extends Error {
  constructor(code, message) {
    super(message)
    this.code = code
  }
}

export async function bookShift(uid, opportunity, myBookings) {
  const clash = findClash(myBookings, opportunity)
  if (clash) throw new BookingError('clash', `This clashes with ${clash.title}.`)

  const oppRef = doc(db, 'opportunities', opportunity.id)
  const bookingRef = doc(db, 'bookings', bookingId(opportunity.id, uid))

  await runTransaction(db, async (tx) => {
    const oppSnap = await tx.get(oppRef)
    const bookingSnap = await tx.get(bookingRef)
    if (!oppSnap.exists()) throw new BookingError('missing', 'This opportunity no longer exists.')
    if (bookingSnap.exists() && bookingSnap.data().status === 'booked')
      throw new BookingError('already', 'You have already booked this shift.')
    const opp = oppSnap.data()
    if ((opp.booked ?? 0) >= opp.capacity)
      throw new BookingError('full', 'Sorry, this shift has just filled up.')

    tx.set(bookingRef, {
      uid,
      opportunityId: opportunity.id,
      title: opp.title,
      organisation: opp.organisation,
      location: opp.location,
      shift: opp.shift,
      status: 'booked',
      updatedAt: serverTimestamp(),
    })
    tx.update(oppRef, { booked: (opp.booked ?? 0) + 1 })
  })
}

export async function cancelBooking(uid, opportunityId) {
  const oppRef = doc(db, 'opportunities', opportunityId)
  const bookingRef = doc(db, 'bookings', bookingId(opportunityId, uid))

  await runTransaction(db, async (tx) => {
    const oppSnap = await tx.get(oppRef)
    const bookingSnap = await tx.get(bookingRef)
    if (!bookingSnap.exists() || bookingSnap.data().status !== 'booked') return
    tx.update(bookingRef, { status: 'cancelled', updatedAt: serverTimestamp() })
    if (oppSnap.exists())
      tx.update(oppRef, { booked: Math.max(0, (oppSnap.data().booked ?? 0) - 1) })
  })
}
