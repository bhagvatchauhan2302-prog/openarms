import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import App from './App.jsx'

const renderAt = (path = '/') =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )

describe('App shell', () => {
  it('shows the home page with the OpenArms heading', () => {
    renderAt()
    expect(screen.getByRole('heading', { name: 'OpenArms' })).toBeInTheDocument()
  })

  it('sends a logged-out visitor who clicks Discover to the login page', async () => {
    renderAt()
    await userEvent.click(screen.getByRole('link', { name: 'Discover' }))
    expect(screen.getByRole('heading', { name: 'Log in' })).toBeInTheDocument()
  })

  it('shows Log in and Sign up links in the menu when nobody is logged in', () => {
    renderAt()
    const menu = screen.getByRole('navigation', { name: 'Main' })
    expect(within(menu).getByRole('link', { name: 'Log in' })).toBeInTheDocument()
    expect(within(menu).getByRole('link', { name: 'Sign up' })).toBeInTheDocument()
  })

  it('sends a logged-out visitor from the profile page to the login page', () => {
    renderAt('/profile')
    expect(screen.getByRole('heading', { name: 'Log in' })).toBeInTheDocument()
  })
})