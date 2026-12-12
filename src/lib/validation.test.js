import { describe, it, expect } from 'vitest'
import { signUpSchema, logInSchema } from './validation.js'

const valid = {
  name: 'Sam Lee',
  email: 'sam@example.com',
  password: 'Volunteer1',
  confirmPassword: 'Volunteer1',
}
const firstError = (result) => result.error.issues[0].message

describe('signUpSchema (EX-01.1)', () => {
  it('accepts valid details', () => {
    expect(signUpSchema.safeParse(valid).success).toBe(true)
  })
  it('rejects a password shorter than 8 characters', () => {
    const r = signUpSchema.safeParse({ ...valid, password: 'Vol1', confirmPassword: 'Vol1' })
    expect(r.success).toBe(false)
    expect(firstError(r)).toBe('Use at least 8 characters')
  })
  it('rejects a password with no capital letter', () => {
    const r = signUpSchema.safeParse({
      ...valid,
      password: 'volunteer1',
      confirmPassword: 'volunteer1',
    })
    expect(firstError(r)).toBe('Add a capital letter')
  })
  it('rejects a password with no number', () => {
    const r = signUpSchema.safeParse({
      ...valid,
      password: 'Volunteers',
      confirmPassword: 'Volunteers',
    })
    expect(firstError(r)).toBe('Add a number')
  })
  it('rejects passwords that do not match', () => {
    const r = signUpSchema.safeParse({ ...valid, confirmPassword: 'Volunteer2' })
    expect(firstError(r)).toBe('Passwords do not match')
    expect(r.error.issues[0].path).toEqual(['confirmPassword'])
  })
  it('rejects an invalid email', () => {
    const r = signUpSchema.safeParse({ ...valid, email: 'not-an-email' })
    expect(firstError(r)).toBe('Enter a valid email address')
  })
  it('rejects a blank name', () => {
    const r = signUpSchema.safeParse({ ...valid, name: '   ' })
    expect(firstError(r)).toBe('Enter your name')
  })
})

describe('logInSchema (EX-01.2)', () => {
  it('needs an email and a password', () => {
    expect(logInSchema.safeParse({ email: 'sam@example.com', password: 'x' }).success).toBe(true)
    expect(logInSchema.safeParse({ email: 'sam@example.com', password: '' }).success).toBe(false)
  })
})
