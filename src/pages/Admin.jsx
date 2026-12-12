import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import Button from '../components/Button.jsx'
import { getProfile } from '../lib/profile.js'
import { addSampleOpportunities } from '../lib/opportunities.js'

// Administrator tools. For now: load sample opportunities for testing the Discover page.
// Organisation verification (EX-06) will be added here.
export default function Admin() {
  const { user } = useAuth()
  const [role, setRole] = useState(null)
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    getProfile(user.uid).then((p) => setRole(p?.role ?? 'volunteer'))
  }, [user.uid])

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

  return (
    <section>
      <h1 className="text-2xl font-bold">Admin</h1>
      <p className="mt-2 text-slate-600">
        Sample opportunities are made-up test data, clearly labelled "Sample". Click once only.
      </p>
      <Button type="button" className="mt-4" onClick={handleSeed} disabled={busy}>
        Add sample opportunities
      </Button>
      <p role="status" className="mt-2">
        {message}
      </p>
    </section>
  )
}
