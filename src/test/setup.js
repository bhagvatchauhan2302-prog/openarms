import '@testing-library/jest-dom/vitest'
import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'

// Remove each rendered screen after its test so tests cannot affect each other.
afterEach(() => cleanup())
