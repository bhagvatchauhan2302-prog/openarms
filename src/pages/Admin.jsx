import { useCallback, useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import Button from '../components/Button.jsx'
import { getProfile } from '../lib/profile.js'
import { addSampleOpportunities, formatShift } from '../lib/opportunities.js'
import { listBookedForAdmin, markCompleted } from '../lib/impact.js'

// Administrator tools:
// 1. load sample opportunities for testing (until organisations can post, EX-05);
// 2. mark booked shifts as completed (stand-in until organisations confirm attendance, EX-08).
export default function Admin() {
  const { user } = useAuth()
  const [role, setRole] = useState(null)
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const [booked, setBooked] = useState([])

  const loadBooked = useCallback(() => listBookedForAdmin().then(setBooked), [])

  useEffect(() => {
    getProfile(user.uid).then((p) => {
      const r = p?.role ?? 'volunteer'
      setRole(r)
      if (r === 'admin') loadBooked().catch(() => setMessage('Could not load bookings.'))
    })
  }, [user.uid, loadBooked])

  if (role === null) return <p>Loading…</p>
  if (role !== 'admin')
    return (
      <section>
        <h1 className="text-2xl font-bold">Admin</h1>
        <p className="mt-2">Only administrators can use this page.</p>
      </section>
    )

  async function handleSeed() {
    setBusy(true)
    try {
      const n = await addSampleOpportunities()
      setMessage(`Added ${n} sample opportunities.`)
    } catch {
      setMessage('Could not add sample data.')
    }
    setBusy(false)
  }

  async function handleComplete(b) {
    setBusy(true)
    try {
      await markCompleted(b.id)
      setMessage(`Marked "${b.title}" as completed.`)
      await loadBooked()
    } catch {
      setMessage('Could not update the booking.')
    }
    setBusy(false)
  }

  return (
    <section>
      <h1 className="text-2xl font-bold">Admin</h1>
      <p role="status" className="mt-2 font-medium">
        {message}
      </p>

      <h2 className="mt-6 text-lg font-semibold">Sample data</h2>
      <p className="mt-1 text-slate-600">
        Made-up test opportunities, labelled "Sample". Click once only.
      </p>
      <Button type="button" className="mt-2" onClick={handleSeed} disabled={busy}>
        Add sample opportunities
      </Button>

      <h2 className="mt-8 text-lg font-semibold">Mark shifts as completed</h2>
      <p className="mt-1 text-slate-600">
        Until organisations can confirm attendance (EX-08), an administrator marks a booked shift as
        completed. Only completed shifts count towards hours and badges.
      </p>
      {booked.length === 0 ? (
        <p className="mt-2">No booked shifts waiting.</p>
      ) : (
        <ul className="mt-3 space-y-2">
          {booked.map((b) => (
            <li
              key={b.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded border border-slate-200 bg-white p-3"
            >
              <span>
                <span className="font-medium">{b.title}</span> · {formatShift(b.shift)}
              </span>
              <button
                type="button"
                onClick={() => handleComplete(b)}
                disabled={busy}
                aria-label={`Mark ${b.title} completed`}
                className="rounded border border-teal-700 px-3 py-1 text-teal-800 hover:bg-teal-50 disabled:opacity-60"
              >
                Mark completed
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
