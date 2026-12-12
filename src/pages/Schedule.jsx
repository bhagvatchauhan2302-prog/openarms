import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { cancelBooking, listMyBookings, sortByShift } from '../lib/bookings.js'
import { formatShift, shiftHours } from '../lib/opportunities.js'

// EX-03: the volunteer's booked shifts in day and time order, with cancel.
export default function Schedule() {
  const { user } = useAuth()
  const [bookings, setBookings] = useState(null)
  const [error, setError] = useState('')
  const [busyId, setBusyId] = useState(null)

  const load = useCallback(
    () =>
      listMyBookings(user.uid).then((all) => sortByShift(all.filter((b) => b.status === 'booked'))),
    [user.uid],
  )

  useEffect(() => {
    let active = true
    load()
      .then((b) => active && setBookings(b))
      .catch(() => active && setError('Could not load your schedule.'))
    return () => {
      active = false
    }
  }, [load])

  async function handleCancel(b) {
    setBusyId(b.opportunityId)
    try {
      await cancelBooking(user.uid, b.opportunityId)
      setBookings(await load())
    } catch {
      setError('Could not cancel. Please try again.')
    }
    setBusyId(null)
  }

  if (error) return <p role="alert">{error}</p>
  if (bookings === null) return <p>Loading your schedule…</p>

  const totalHours = bookings.reduce((sum, b) => sum + shiftHours(b.shift), 0)

  return (
    <section>
      <h1 className="text-2xl font-bold">My schedule</h1>
      {bookings.length === 0 ? (
        <p className="mt-4">
          You have no shifts booked yet.{' '}
          <Link to="/discover" className="text-teal-700 underline">
            Find an opportunity
          </Link>
        </p>
      ) : (
        <>
          <p className="mt-1 text-slate-600">
            {bookings.length} {bookings.length === 1 ? 'shift' : 'shifts'} booked · {totalHours}{' '}
            hours planned
          </p>
          <ul className="mt-4 space-y-3">
            {bookings.map((b) => (
              <li
                key={b.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-4"
              >
                <div>
                  <p className="font-semibold">{b.title}</p>
                  <p className="text-sm text-slate-600">
                    {formatShift(b.shift)} · {b.organisation} · {b.location}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCancel(b)}
                  disabled={busyId === b.opportunityId}
                  aria-label={`Cancel ${b.title}`}
                  className="rounded border border-red-700 px-3 py-1 text-red-700 hover:bg-red-50 disabled:opacity-60"
                >
                  {busyId === b.opportunityId ? 'Cancelling…' : 'Cancel shift'}
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}
