import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Impact from './Impact.jsx'
import { listMyBookings } from '../lib/bookings.js'

vi.mock('../context/AuthContext.jsx', () => ({ useAuth: () => ({ user: { uid: 'u1' } }) }))
vi.mock('../lib/bookings.js', async (importOriginal) => ({
  ...(await importOriginal()),
  listMyBookings: vi.fn(),
}))

const booking = (id, title, status, start, end) => ({
  id,
  title,
  status,
  organisation: 'Org',
  shift: { day: 'Mon', start, end },
})

function renderPage() {
  render(
    <MemoryRouter>
      <Impact />
    </MemoryRouter>,
  )
}

describe('My impact page (EX-04)', () => {
  it('shows total hours from completed shifts and the earned badge', async () => {
    vi.mocked(listMyBookings).mockResolvedValue([
      booking('1', 'Kitchen', 'completed', 13, 16),
      booking('2', 'Driver', 'booked', 9, 11),
    ])
    renderPage()
    expect(await screen.findByTestId('total-hours')).toHaveTextContent('3')
    expect(screen.getByText(/First shift/)).toHaveTextContent('(earned)')
    expect(screen.getByText(/Kitchen/)).toBeInTheDocument()
    expect(screen.queryByText(/Driver/)).not.toBeInTheDocument()
  })

  it('shows zero hours and no earned badges for a new volunteer', async () => {
    vi.mocked(listMyBookings).mockResolvedValue([])
    renderPage()
    expect(await screen.findByTestId('total-hours')).toHaveTextContent('0')
    expect(screen.queryByText(/\(earned\)/)).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Find a shift' })).toBeInTheDocument()
  })
})
