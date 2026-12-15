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
      <div className="rounded-2xl border border-green-100 bg-green-50/60 px-6 py-12 sm:px-10">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900">OpenArms</h1>
        <p className="mt-3 max-w-2xl text-lg text-gray-600">
          Find short volunteering shifts that match your skills and the time you actually have free.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          {user ? (
            <Link
              to="/discover"
              className="rounded-lg bg-green-600 px-5 py-3 font-medium text-white shadow-sm transition-colors hover:bg-green-700"
            >
              Find opportunities
            </Link>
          ) : (
            <>
              <Link
                to="/signup"
                className="rounded-lg bg-green-600 px-5 py-3 font-medium text-white shadow-sm transition-colors hover:bg-green-700"
              >
                Get started
              </Link>
              <Link
                to="/login"
                className="rounded-lg border border-gray-300 bg-white px-5 py-3 font-medium text-gray-700 transition-colors hover:bg-gray-50"
              >
                Log in
              </Link>
            </>
          )}
        </div>
      </div>

      <h2 className="mt-12 text-xl font-semibold text-gray-900">How it works</h2>
      <ol className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(([n, title, text]) => (
          <li key={n} className="card-lift rounded-xl border border-gray-200 bg-white p-5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-green-100 font-semibold text-green-700">
              {n}
            </span>
            <p className="mt-3 font-semibold text-gray-900">{title}</p>
            <p className="mt-1 text-sm text-gray-500">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}