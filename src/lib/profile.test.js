import { describe, it, expect } from 'vitest'
import { toggleSlot, hasSlot, toggleSkill } from './profile.js'

describe('toggleSlot (EX-01.4 availability grid)', () => {
  it('adds a slot that is not there', () => {
    expect(toggleSlot([], 'Mon', 'morning')).toEqual([{ day: 'Mon', band: 'morning' }])
  })
  it('removes a slot that is already there', () => {
    const start = [
      { day: 'Mon', band: 'morning' },
      { day: 'Tue', band: 'evening' },
    ]
    expect(toggleSlot(start, 'Mon', 'morning')).toEqual([{ day: 'Tue', band: 'evening' }])
  })
  it('never adds the same slot twice', () => {
    const once = toggleSlot([], 'Wed', 'afternoon')
    const twice = toggleSlot(once, 'Wed', 'afternoon')
    expect(twice).toEqual([])
  })
  it('does not change the original list', () => {
    const start = [{ day: 'Mon', band: 'morning' }]
    toggleSlot(start, 'Fri', 'evening')
    expect(start).toEqual([{ day: 'Mon', band: 'morning' }])
  })
  it('hasSlot reports whether a slot is selected', () => {
    const a = [{ day: 'Sat', band: 'afternoon' }]
    expect(hasSlot(a, 'Sat', 'afternoon')).toBe(true)
    expect(hasSlot(a, 'Sat', 'morning')).toBe(false)
  })
})

describe('toggleSkill (EX-01.3 skills picker)', () => {
  it('adds and removes a skill', () => {
    const on = toggleSkill([], 'Cooking')
    expect(on).toEqual(['Cooking'])
    expect(toggleSkill(on, 'Cooking')).toEqual([])
  })
})
