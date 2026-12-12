import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import Schedule from './Schedule.jsx'
import { cancelBooking, listMyBookings } from '../lib/bookings.js'

vi.mock('../context/AuthContext.jsx', () => ({ useAuth: () => ({ user: { uid: 'u1' } }) }))
vi.mock('../lib/bookings.js', async (importOriginal) => ({
  ...(await importOriginal()),
  listMyBookings: vi.fn(),
  cancelBooking: vi.fn(),
}))

const booking = (id, title, day, start, end, status = 'booked') => ({
  id,
  opportunityId: id,
  title,
  organisation: 'Org',
  location: 'Place',
  status,
  shift: { day, start, end },
})

function renderPage() {
  render(
    <MemoryRouter>
      <Schedule />
    </MemoryRouter>,
  )
}

describe('My schedule (EX-03)', () => {
  it('lists booked shifts in day order and leaves out cancelled ones', async () => {
    vi.mocked(listMyBookings).mockResolvedValue([
      booking('s', 'Saturday park', 'Sat', 9, 12),
      booking('m', 'Monday kitchen', 'Mon', 13, 16),
      booking('c', 'Cancelled one', 'Tue', 9, 10, 'cancelled'),
    ])
    renderPage()
    const items = await screen.findAllByRole('listitem')
    expect(items.map((li) => li.querySelector('p').textContent)).toEqual([
      'Monday kitchen',
      'Saturday park',
    ])
    expect(screen.getByText(/2 shifts booked · 6 hours planned/)).toBeInTheDocument()
  })

  it('removes a shift straight away when it is cancelled', async () => {
    vi.mocked(listMyBookings)
      .mockResolvedValueOnce([booking('m', 'Monday kitchen', 'Mon', 13, 16)])
      .mockResolvedValue([booking('m', 'Monday kitchen', 'Mon', 13, 16, 'cancelled')])
    vi.mocked(cancelBooking).mockResolvedValue()
    renderPage()
    await userEvent.click(await screen.findByRole('button', { name: 'Cancel Monday kitchen' }))
    expect(cancelBooking).toHaveBeenCalledWith('u1', 'm')
    expect(await screen.findByText(/You have no shifts booked yet/)).toBeInTheDocument()
  })

  it('shows a helpful message when nothing is booked', async () => {
    vi.mocked(listMyBookings).mockResolvedValue([])
    renderPage()
    expect(await screen.findByRole('link', { name: 'Find an opportunity' })).toBeInTheDocument()
  })
})
