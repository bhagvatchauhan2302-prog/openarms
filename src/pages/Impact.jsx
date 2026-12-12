import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { listMyBookings, sortByShift } from '../lib/bookings.js'
import { badgeProgress, impactSummary } from '../lib/impact.js'
import { formatShift, shiftHours } from '../lib/opportunities.js'

// EX-04: total hours, impact and badges, from completed shifts only.
export default function Impact() {
  const { user } = useAuth()
  const [bookings, setBookings] = useState(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    let active = true
    listMyBookings(user.uid)
      .then((b) => active && setBookings(b))
      .catch(() => active && setError(true))
    return () => {
      active = false
    }
  }, [user.uid])

  if (error) return <p role="alert">Could not load your impact.</p>
  if (bookings === null) return <p>Loading your impact…</p>

  const summary = impactSummary(bookings)
  const badges = badgeProgress(summary)

  return (
    <section>
      <h1 className="text-2xl font-bold">My impact</h1>

      <div className="mt-4 rounded-lg bg-teal-700 p-6 text-white">
        <p className="text-sm uppercase tracking-wide opacity-90">Total hours given</p>
        <p className="text-5xl font-bold" data-testid="total-hours">
          {summary.hours}
        </p>
        <p className="mt-2">
          {summary.shifts === 0
            ? 'Your hours appear here once a shift is marked as completed.'
            : `You completed ${summary.shifts} ${summary.shifts === 1 ? 'shift' : 'shifts'} for ${summary.organisations} ${summary.organisations === 1 ? 'organisation' : 'organisations'}. Thank you!`}
        </p>
      </div>

      <h2 className="mt-8 text-lg font-semibold">Badges</h2>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
        {badges.map((b) => (
          <li
            key={b.id}
            className={`rounded-lg border p-4 ${b.earned ? 'border-teal-700 bg-teal-50' : 'border-slate-200 bg-white'}`}
          >
            <p className="font-semibold">
              {b.earned ? '🏅 ' : '🔒 '}
              {b.name}
              <span className="sr-only">{b.earned ? ' (earned)' : ' (not earned yet)'}</span>
            </p>
            <p className="text-sm text-slate-600">{b.description}</p>
            <div className="mt-2 h-2 rounded bg-slate-200" aria-hidden="true">
              <div
                className="h-2 rounded bg-teal-700"
                style={{ width: `${(b.value / b.target) * 100}%` }}
              />
            </div>
            <p className="mt-1 text-xs text-slate-600">
              {b.value} / {b.target}
            </p>
          </li>
        ))}
      </ul>

      <h2 className="mt-8 text-lg font-semibold">Completed shifts</h2>
      {summary.completed.length === 0 ? (
        <p className="mt-2">
          None yet.{' '}
          <Link to="/discover" className="text-teal-700 underline">
            Find a shift
          </Link>
        </p>
      ) : (
        <ul className="mt-2 space-y-2">
          {sortByShift(summary.completed).map((b) => (
            <li key={b.id} className="rounded border border-slate-200 bg-white p-3">
              <span className="font-medium">{b.title}</span> · {formatShift(b.shift)} ·{' '}
              {shiftHours(b.shift)} h · {b.organisation}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
