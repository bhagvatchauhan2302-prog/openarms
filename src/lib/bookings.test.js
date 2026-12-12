import { describe, it, expect } from 'vitest'
import {
  bookingId,
  shiftsOverlap,
  findClash,
  placesLeft,
  bookingState,
  sortByShift,
} from './bookings.js'

const mon13to16 = { day: 'Mon', start: 13, end: 16 }

describe('shiftsOverlap (EX-03 clash rule)', () => {
  it('finds an overlap on the same day', () => {
    expect(shiftsOverlap(mon13to16, { day: 'Mon', start: 15, end: 17 })).toBe(true)
  })
  it('does not count shifts that only touch end to start', () => {
    expect(shiftsOverlap(mon13to16, { day: 'Mon', start: 16, end: 18 })).toBe(false)
  })
  it('never clashes across different days', () => {
    expect(shiftsOverlap(mon13to16, { day: 'Tue', start: 13, end: 16 })).toBe(false)
  })
  it('catches a shift fully inside another', () => {
    expect(shiftsOverlap(mon13to16, { day: 'Mon', start: 14, end: 15 })).toBe(true)
  })
})

describe('findClash', () => {
  const myBookings = [
    { opportunityId: 'a', title: 'Kitchen', status: 'booked', shift: mon13to16 },
    {
      opportunityId: 'b',
      title: 'Old one',
      status: 'cancelled',
      shift: { day: 'Tue', start: 9, end: 12 },
    },
  ]
  it('returns the clashing booked shift', () => {
    expect(
      findClash(myBookings, { id: 'c', shift: { day: 'Mon', start: 14, end: 17 } }).title,
    ).toBe('Kitchen')
  })
  it('ignores cancelled bookings', () => {
    expect(findClash(myBookings, { id: 'c', shift: { day: 'Tue', start: 10, end: 11 } })).toBeNull()
  })
  it('does not treat a shift as clashing with itself', () => {
    expect(findClash(myBookings, { id: 'a', shift: mon13to16 })).toBeNull()
  })
})

describe('placesLeft and bookingState (what the Book button shows)', () => {
  const opp = {
    id: 'x',
    title: 'Driver',
    capacity: 2,
    booked: 1,
    shift: { day: 'Wed', start: 10, end: 12 },
  }

  it('counts places left and never goes below zero', () => {
    expect(placesLeft(opp)).toBe(1)
    expect(placesLeft({ ...opp, booked: 5 })).toBe(0)
  })
  it('shows open with places left', () => {
    expect(bookingState([], opp)).toEqual({ kind: 'open', placesLeft: 1 })
  })
  it('shows full when capacity is reached', () => {
    expect(bookingState([], { ...opp, booked: 2 })).toEqual({ kind: 'full' })
  })
  it('shows booked when I already booked it, even if it is now full', () => {
    const mine = [{ opportunityId: 'x', status: 'booked', shift: opp.shift }]
    expect(bookingState(mine, { ...opp, booked: 2 })).toEqual({ kind: 'booked' })
  })
  it('lets me book again after cancelling', () => {
    const mine = [{ opportunityId: 'x', status: 'cancelled', shift: opp.shift }]
    expect(bookingState(mine, opp).kind).toBe('open')
  })
  it('shows a clash with the other booking title', () => {
    const mine = [
      {
        opportunityId: 'y',
        title: 'Tutor',
        status: 'booked',
        shift: { day: 'Wed', start: 11, end: 13 },
      },
    ]
    expect(bookingState(mine, opp)).toEqual({ kind: 'clash', with: 'Tutor' })
  })
})

describe('sortByShift (schedule order)', () => {
  it('orders by weekday, then start time, without changing the input', () => {
    const input = [
      { id: 1, shift: { day: 'Sat', start: 9, end: 12 } },
      { id: 2, shift: { day: 'Mon', start: 13, end: 16 } },
      { id: 3, shift: { day: 'Mon', start: 9, end: 11 } },
    ]
    expect(sortByShift(input).map((b) => b.id)).toEqual([3, 2, 1])
    expect(input.map((b) => b.id)).toEqual([1, 2, 3])
  })
})

describe('bookingId', () => {
  it('is the same for the same person and shift, so one person cannot book twice', () => {
    expect(bookingId('opp1', 'u1')).toBe('opp1_u1')
    expect(bookingId('opp1', 'u1')).toBe(bookingId('opp1', 'u1'))
  })
})
