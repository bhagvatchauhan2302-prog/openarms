import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import Discover from './Discover.jsx'
import { getProfile } from '../lib/profile.js'
import { listOpportunities } from '../lib/opportunities.js'
import { bookShift, listMyBookings } from '../lib/bookings.js'

vi.mock('../context/AuthContext.jsx', () => ({ useAuth: () => ({ user: { uid: 'u1' } }) }))
vi.mock('../lib/profile.js', async (importOriginal) => ({
  ...(await importOriginal()),
  getProfile: vi.fn(),
}))
vi.mock('../lib/opportunities.js', async (importOriginal) => ({
  ...(await importOriginal()),
  listOpportunities: vi.fn(),
}))
vi.mock('../lib/bookings.js', async (importOriginal) => ({
  ...(await importOriginal()),
  listMyBookings: vi.fn(),
  bookShift: vi.fn(),
}))

const shift = { day: 'Mon', start: 13, end: 16 }
const opps = [
  {
    id: 'a',
    title: 'Driver',
    organisation: 'Org A',
    location: 'X',
    requiredSkills: ['Driving'],
    shift,
    capacity: 2,
    booked: 2,
  },
  {
    id: 'b',
    title: 'Cook',
    organisation: 'Org B',
    location: 'Y',
    requiredSkills: ['Cooking'],
    shift,
    capacity: 3,
    booked: 0,
  },
]
const cook = { skills: ['Cooking'], availability: [{ day: 'Mon', band: 'afternoon' }] }

function renderPage() {
  render(
    <MemoryRouter>
      <Discover />
    </MemoryRouter>,
  )
}

describe('Discover page (EX-02, EX-03)', () => {
  afterEach(() => vi.mocked(bookShift).mockReset())

  it('shows the best match first with its percentage', async () => {
    vi.mocked(getProfile).mockResolvedValue(cook)
    vi.mocked(listOpportunities).mockResolvedValue(opps)
    vi.mocked(listMyBookings).mockResolvedValue([])
    renderPage()
    const headings = await screen.findAllByRole('heading', { level: 2 })
    expect(headings.map((h) => h.textContent)).toEqual(['Cook', 'Driver'])
    expect(screen.getByText('100% match')).toBeInTheDocument()
    expect(screen.getByText('40% match')).toBeInTheDocument()
  })

  it('shows Full instead of a Book button when a shift is full', async () => {
    vi.mocked(getProfile).mockResolvedValue(cook)
    vi.mocked(listOpportunities).mockResolvedValue(opps)
    vi.mocked(listMyBookings).mockResolvedValue([])
    renderPage()
    expect(await screen.findByText('Full')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Book Driver' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Book Cook' })).toBeInTheDocument()
  })

  it('books a shift and then shows it as booked', async () => {
    vi.mocked(getProfile).mockResolvedValue(cook)
    vi.mocked(listOpportunities).mockResolvedValue(opps)
    vi.mocked(listMyBookings)
      .mockResolvedValueOnce([])
      .mockResolvedValue([{ opportunityId: 'b', status: 'booked', shift }])
    vi.mocked(bookShift).mockResolvedValue()
    renderPage()
    await userEvent.click(await screen.findByRole('button', { name: 'Book Cook' }))
    expect(bookShift).toHaveBeenCalledWith('u1', expect.objectContaining({ id: 'b' }), [])
    expect(await screen.findByText('Booked: Cook.')).toBeInTheDocument()
    expect(screen.getByText(/Booked\. See it in My schedule/)).toBeInTheDocument()
  })

  it('asks the volunteer to fill in their profile when it is empty', async () => {
    vi.mocked(getProfile).mockResolvedValue({ skills: [], availability: [] })
    vi.mocked(listOpportunities).mockResolvedValue(opps)
    vi.mocked(listMyBookings).mockResolvedValue([])
    renderPage()
    expect(await screen.findByRole('link', { name: 'Update your profile' })).toBeInTheDocument()
  })

  it('says so when no opportunities exist yet', async () => {
    vi.mocked(getProfile).mockResolvedValue(cook)
    vi.mocked(listOpportunities).mockResolvedValue([])
    vi.mocked(listMyBookings).mockResolvedValue([])
    renderPage()
    expect(await screen.findByText('No opportunities have been posted yet.')).toBeInTheDocument()
  })
})
