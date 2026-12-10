import { NavLink, Outlet } from 'react-router-dom'

const links = [
  ['/', 'Home'],
  ['/discover', 'Discover'],
  ['/schedule', 'My schedule'],
  ['/impact', 'My impact'],
  ['/organisation', 'Organisation'],
]

export default function Layout() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-teal-700 text-white">
        <nav
          aria-label="Main"
          className="mx-auto flex max-w-5xl flex-wrap items-center gap-4 px-4 py-3"
        >
          <span className="text-lg font-bold">OpenArms</span>
          {links.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `rounded px-2 py-1 hover:bg-teal-600 ${isActive ? 'bg-teal-900' : ''}`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  )
}
