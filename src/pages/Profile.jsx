import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import AvailabilityGrid from '../components/AvailabilityGrid.jsx'
import Button from '../components/Button.jsx'
import { SKILLS, getProfile, saveProfile, toggleSkill, toggleSlot } from '../lib/profile.js'

export default function Profile() {
  const { user } = useAuth()
  const [skills, setSkills] = useState([])
  const [availability, setAvailability] = useState([])
  const [status, setStatus] = useState('loading')

  // Load the saved profile once, when the page opens.
  useEffect(() => {
    let active = true
    getProfile(user.uid)
      .then((profile) => {
        if (!active) return
        setSkills(profile?.skills ?? [])
        setAvailability(profile?.availability ?? [])
        setStatus('ready')
      })
      .catch(() => active && setStatus('error'))
    return () => {
      active = false
    }
  }, [user.uid])

  async function handleSave() {
    setStatus('saving')
    try {
      await saveProfile(user.uid, { skills, availability })
      setStatus('saved')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'loading') return <p>Loading your profile…</p>

  return (
    <section>
      <h1 className="text-2xl font-bold">Your profile</h1>
      <p className="mt-1 text-slate-600">
        We use your skills and free times to match you with shifts. You can change them any time.
      </p>

      <fieldset className="mt-6">
        <legend className="mb-2 text-lg font-semibold">Skills</legend>
        <div className="flex flex-wrap gap-2">
          {SKILLS.map((skill) => {
            const on = skills.includes(skill)
            return (
              <button
                key={skill}
                type="button"
                aria-pressed={on}
                onClick={() => setSkills((s) => toggleSkill(s, skill))}
                className={`rounded-full border px-3 py-1 ${on ? 'border-teal-700 bg-teal-700 text-white' : 'border-slate-300 bg-white'}`}
              >
                {skill}
              </button>
            )
          })}
        </div>
      </fieldset>

      <fieldset className="mt-6">
        <legend className="mb-2 text-lg font-semibold">When are you free?</legend>
        <p className="mb-2 text-sm text-slate-600">Morning 6-12, afternoon 12-5, evening 5-10.</p>
        <AvailabilityGrid
          value={availability}
          onToggle={(day, band) => setAvailability((a) => toggleSlot(a, day, band))}
        />
      </fieldset>

      <div className="mt-6 flex items-center gap-4">
        <Button type="button" onClick={handleSave} disabled={status === 'saving'}>
          {status === 'saving' ? 'Saving…' : 'Save profile'}
        </Button>
        <p role="status" className="text-sm">
          {status === 'saved' && 'Profile saved.'}
          {status === 'error' && <span className="text-red-700">Could not save. Please try again.</span>}
        </p>
      </div>
    </section>
  )
}