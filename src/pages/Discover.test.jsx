import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Discover from './Discover.jsx'
import { getProfile } from '../lib/profile.js'
import { listOpportunities } from '../lib/opportunities.js'

vi.mock('../context/AuthContext.jsx', () => ({ useAuth: () => ({ user: { uid: 'u1' } }) }))
vi.mock('../lib/profile.js', () => ({ getProfile: vi.fn() }))
vi.mock('../lib/opportunities.js', async (importOriginal) => ({
  ...(await importOriginal()),
  listOpportunities: vi.fn(),
}))

const opps = [
  {
    id: 'a',
    title: 'Driver',
    organisation: 'Org A',
    location: 'X',
    requiredSkills: ['Driving'],
    shift: { day: 'Mon', start: 13, end: 16 },
  },
  {
    id: 'b',
    title: 'Cook',
    organisation: 'Org B',
    location: 'Y',
    requiredSkills: ['Cooking'],
    shift: { day: 'Mon', start: 13, end: 16 },
  },
]

function renderPage() {
  render(
    <MemoryRouter>
      <Discover />
    </MemoryRouter>,
  )
}

describe('Discover page (EX-02)', () => {
  it('shows the best match first with its percentage', async () => {
    vi.mocked(getProfile).mockResolvedValue({
      skills: ['Cooking'],
      availability: [{ day: 'Mon', band: 'afternoon' }],
    })
    vi.mocked(listOpportunities).mockResolvedValue(opps)
    renderPage()
    const headings = await screen.findAllByRole('heading', { level: 2 })
    expect(headings.map((h) => h.textContent)).toEqual(['Cook', 'Driver'])
    expect(screen.getByText('100% match')).toBeInTheDocument()
    expect(screen.getByText('40% match')).toBeInTheDocument()
  })

  it('asks the volunteer to fill in their profile when it is empty', async () => {
    vi.mocked(getProfile).mockResolvedValue({ skills: [], availability: [] })
    vi.mocked(listOpportunities).mockResolvedValue(opps)
    renderPage()
    expect(await screen.findByRole('link', { name: 'Update your profile' })).toBeInTheDocument()
  })

  it('says so when no opportunities exist yet', async () => {
    vi.mocked(getProfile).mockResolvedValue({ skills: ['Cooking'], availability: [] })
    vi.mocked(listOpportunities).mockResolvedValue([])
    renderPage()
    expect(await screen.findByText('No opportunities have been posted yet.')).toBeInTheDocument()
  })
})
