import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { logOut } from '../lib/auth.js'

const links = [
  ['/', 'Home'],
  ['/discover', 'Discover'],
  ['/schedule', 'My schedule'],
  ['/impact', 'My impact'],
  ['/organisation', 'Organisation'],
]

const linkClass = ({ isActive }) =>
  `rounded-lg px-3 py-1.5 text-sm transition-colors ${
    isActive
      ? 'bg-green-50 font-medium text-green-700'
      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
  }`

export default function Layout() {
  const { user } = useAuth()
  const navigate = useNavigate()

  async function handleLogOut() {
    await logOut()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <header className="sticky top-0 z-10 border-b border-gray-200 bg-white/90 backdrop-blur">
        <nav aria-label="Main" className="mx-auto flex max-w-5xl flex-wrap items-center gap-2 px-4 py-3">
          <span className="mr-4 text-lg font-bold text-green-700">OpenArms</span>
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'} className={linkClass}>
              {label}
            </NavLink>
          ))}
          <span className="ml-auto flex items-center gap-2">
            {user ? (
              <>
                <NavLink to="/profile" className={linkClass}>
                  Profile
                </NavLink>
                <button
                  type="button"
                  onClick={handleLogOut}
                  className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Log out
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" className={linkClass}>
                  Log in
                </NavLink>
                <NavLink
                  to="/signup"
                  className="rounded-lg bg-green-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-green-700"
                >
                  Sign up
                </NavLink>
              </>
            )}
          </span>
        </nav>
      </header>
      <main className="fade-up mx-auto max-w-5xl px-4 py-10">
        <Outlet />
      </main>
    </div>
  )
}