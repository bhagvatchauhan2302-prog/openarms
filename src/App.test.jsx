import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import App from './App.jsx'

describe('App shell', () => {
  it('shows the home page with the OpenArms heading', () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    )
    expect(screen.getByRole('heading', { name: 'OpenArms' })).toBeInTheDocument()
  })

  it('navigates to the Discover page from the menu', async () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    )
    await userEvent.click(screen.getByRole('link', { name: 'Discover' }))
    expect(screen.getByRole('heading', { name: 'Discover opportunities' })).toBeInTheDocument()
  })
})
