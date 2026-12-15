import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

const steps = [
  ['1', 'Set your profile', 'Pick your skills and the times you are actually free.'],
  ['2', 'Get matched', 'See short shifts ranked by how well they fit you.'],
  ['3', 'Book a shift', 'Book in one click. Full shifts and clashes are blocked.'],
  ['4', 'See your impact', 'Track your hours and earn badges for completed shifts.'],
]

export default function Home() {
  const { user } = useAuth()

  return (
    <section>
      <h1 className="text-3xl font-bold">OpenArms</h1>
      <p className="mt-2 max-w-2xl text-lg text-slate-700">
        Find short volunteering shifts that match your skills and the time you actually have free.
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        {user ? (
          <Link to="/discover" className="rounded bg-teal-700 px-5 py-3 font-medium text-white hover:bg-teal-800">
            Find opportunities
          </Link>
        ) : (
          <>
            <Link to="/signup" className="rounded bg-teal-700 px-5 py-3 font-medium text-white hover:bg-teal-800">
              Get started
            </Link>
            <Link to="/login" className="rounded border border-teal-700 px-5 py-3 font-medium text-teal-800 hover:bg-teal-50">
              Log in
            </Link>
          </>
        )}
      </div>

      <h2 className="mt-10 text-xl font-semibold">How it works</h2>
      <ol className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(([n, title, text]) => (
          <li key={n} className="rounded-lg border border-slate-200 bg-white p-4">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-700 font-bold text-white">
              {n}
            </span>
            <p className="mt-3 font-semibold">{title}</p>
            <p className="mt-1 text-sm text-slate-600">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}