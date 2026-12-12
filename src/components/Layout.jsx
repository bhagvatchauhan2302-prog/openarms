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
  `rounded px-2 py-1 hover:bg-teal-600 ${isActive ? 'bg-teal-900' : ''}`

export default function Layout() {
  const { user } = useAuth()
  const navigate = useNavigate()

  async function handleLogOut() {
    await logOut()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-teal-700 text-white">
        <nav
          aria-label="Main"
          className="mx-auto flex max-w-5xl flex-wrap items-center gap-4 px-4 py-3"
        >
          <span className="text-lg font-bold">OpenArms</span>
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
                  className="rounded px-2 py-1 hover:bg-teal-600"
                >
                  Log out
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" className={linkClass}>
                  Log in
                </NavLink>
                <NavLink to="/signup" className={linkClass}>
                  Sign up
                </NavLink>
              </>
            )}
          </span>
        </nav>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  )
}
