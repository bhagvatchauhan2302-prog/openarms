import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import SignUp from './SignUp.jsx'
import { signUp } from '../lib/auth.js'

// Replace the real Firebase calls with fakes, so the test needs no internet.
vi.mock('../lib/auth.js', () => ({
  signUp: vi.fn(),
  friendlyError: () => 'An account with this email already exists.',
}))

function renderPage() {
  render(
    <MemoryRouter initialEntries={['/signup']}>
      <Routes>
        <Route path="/signup" element={<SignUp />} />
        <Route path="/profile" element={<h1>Your profile</h1>} />
      </Routes>
    </MemoryRouter>,
  )
}

async function fillForm(user, { password = 'Volunteer1', confirm = 'Volunteer1' } = {}) {
  await user.type(screen.getByLabelText('Full name'), 'Sam Lee')
  await user.type(screen.getByLabelText('Email'), 'sam@example.com')
  await user.type(screen.getByLabelText('Password'), password)
  await user.type(screen.getByLabelText('Confirm password'), confirm)
  await user.click(screen.getByRole('button', { name: 'Sign up' }))
}

describe('Sign up page (EX-01.1)', () => {
  afterEach(() => vi.mocked(signUp).mockReset())

  it('shows a clear message for a weak password and does not create an account', async () => {
    const user = userEvent.setup()
    renderPage()
    await fillForm(user, { password: 'weak', confirm: 'weak' })
    expect(await screen.findByText('Use at least 8 characters')).toBeInTheDocument()
    expect(signUp).not.toHaveBeenCalled()
  })

  it('creates the account and goes to the profile page with valid details', async () => {
    vi.mocked(signUp).mockResolvedValue({ uid: 'u1' })
    const user = userEvent.setup()
    renderPage()
    await fillForm(user)
    expect(signUp).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'Sam Lee',
        email: 'sam@example.com',
        password: 'Volunteer1',
      }),
    )
    expect(await screen.findByRole('heading', { name: 'Your profile' })).toBeInTheDocument()
  })

  it('shows a friendly message when the email is already used', async () => {
    vi.mocked(signUp).mockImplementation(async () => {
      throw Object.assign(new Error('in use'), { code: 'auth/email-already-in-use' })
    })
    const user = userEvent.setup()
    renderPage()
    await fillForm(user)
    expect(
      await screen.findByText('An account with this email already exists.'),
    ).toBeInTheDocument()
  })
})
