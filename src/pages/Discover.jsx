import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import OpportunityCard from '../components/OpportunityCard.jsx'
import { getProfile } from '../lib/profile.js'
import { listOpportunities, matchReason } from '../lib/opportunities.js'
import { rankOpportunities } from '../lib/matchScore.js'
import { bookShift, bookingState, listMyBookings } from '../lib/bookings.js'

// EX-02: opportunities ranked by match percentage (60% skills, 40% availability).
// EX-03: each card can be booked; full shifts and clashes are blocked.
export default function Discover() {
  const { user } = useAuth()
  const [state, setState] = useState({ status: 'loading' })
  const [busyId, setBusyId] = useState(null)
  const [message, setMessage] = useState('')

  const load = useCallback(
    () =>
      Promise.all([getProfile(user.uid), listOpportunities(), listMyBookings(user.uid)]).then(
        ([profile, opportunities, bookings]) => {
          const volunteer = {
            skills: profile?.skills ?? [],
            availability: profile?.availability ?? [],
          }
          return {
            status: 'ready',
            volunteer,
            bookings,
            ranked: rankOpportunities(volunteer, opportunities),
          }
        },
      ),
    [user.uid],
  )

  useEffect(() => {
    let active = true
    load()
      .then((s) => active && setState(s))
      .catch(() => active && setState({ status: 'error' }))
    return () => {
      active = false
    }
  }, [load])

  async function handleBook(opp) {
    setBusyId(opp.id)
    setMessage('')
    try {
      await bookShift(user.uid, opp, state.bookings)
      setMessage(`Booked: ${opp.title}.`)
      setState(await load())
    } catch (error) {
      setMessage(error.message || 'Could not book. Please try again.')
    }
    setBusyId(null)
  }

  if (state.status === 'loading') return <p>Finding opportunities for you…</p>
  if (state.status === 'error')
    return <p role="alert">Could not load opportunities. Please try again.</p>

  const { volunteer, ranked, bookings } = state
  const profileEmpty = volunteer.skills.length === 0 && volunteer.availability.length === 0

  return (
    <section>
      <h1 className="text-2xl font-bold">Discover opportunities</h1>
      <p className="mt-1 text-slate-600">
        Best matches first, based on your skills and free times.
      </p>

      {profileEmpty && (
        <p className="mt-4 rounded border border-amber-300 bg-amber-50 p-3">
          Add your skills and free times to get better matches.{' '}
          <Link to="/profile" className="text-teal-700 underline">
            Update your profile
          </Link>
        </p>
      )}

      <p role="status" className="mt-4 font-medium">
        {message}
      </p>

      {ranked.length === 0 ? (
        <p className="mt-6">No opportunities have been posted yet.</p>
      ) : (
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {ranked.map((opp) => (
            <OpportunityCard
              key={opp.id}
              opportunity={opp}
              reason={matchReason(volunteer, opp)}
              booking={bookingState(bookings, opp)}
              busy={busyId === opp.id}
              onBook={() => handleBook(opp)}
            />
          ))}
        </div>
      )}
    </section>
  )
}
