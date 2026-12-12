import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import OpportunityCard from '../components/OpportunityCard.jsx'
import { getProfile } from '../lib/profile.js'
import { listOpportunities, matchReason } from '../lib/opportunities.js'
import { rankOpportunities } from '../lib/matchScore.js'

// EX-02: opportunities ranked by match percentage (60% skills, 40% availability).
export default function Discover() {
  const { user } = useAuth()
  const [state, setState] = useState({ status: 'loading' })

  useEffect(() => {
    let active = true
    Promise.all([getProfile(user.uid), listOpportunities()])
      .then(([profile, opportunities]) => {
        if (!active) return
        const volunteer = {
          skills: profile?.skills ?? [],
          availability: profile?.availability ?? [],
        }
        setState({
          status: 'ready',
          volunteer,
          ranked: rankOpportunities(volunteer, opportunities),
        })
      })
      .catch(() => active && setState({ status: 'error' }))
    return () => {
      active = false
    }
  }, [user.uid])

  if (state.status === 'loading') return <p>Finding opportunities for you…</p>
  if (state.status === 'error')
    return <p role="alert">Could not load opportunities. Please try again.</p>

  const { volunteer, ranked } = state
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

      {ranked.length === 0 ? (
        <p className="mt-6">No opportunities have been posted yet.</p>
      ) : (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {ranked.map((opp) => (
            <OpportunityCard key={opp.id} opportunity={opp} reason={matchReason(volunteer, opp)} />
          ))}
        </div>
      )}
    </section>
  )
}
