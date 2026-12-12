import { describe, it, expect } from 'vitest'
import {
  formatHour,
  formatShift,
  shiftHours,
  matchReason,
  SAMPLE_OPPORTUNITIES,
} from './opportunities.js'
import { rankOpportunities } from './matchScore.js'

describe('shift display helpers', () => {
  it('formats whole and half hours', () => {
    expect(formatHour(13)).toBe('13:00')
    expect(formatHour(9.5)).toBe('09:30')
  })
  it('formats a shift as day and time range', () => {
    expect(formatShift({ day: 'Mon', start: 13, end: 16 })).toBe('Mon 13:00–16:00')
  })
  it('works out shift length and never goes negative', () => {
    expect(shiftHours({ start: 13, end: 16 })).toBe(3)
    expect(shiftHours({ start: 16, end: 13 })).toBe(0)
  })
})

describe('matchReason (EX-02 match explanation)', () => {
  const volunteer = { skills: ['cooking'], availability: [{ day: 'Mon', band: 'afternoon' }] }
  const shift = { day: 'Mon', start: 13, end: 16 }

  it('names matched skills and a free day', () => {
    const opp = { requiredSkills: ['Cooking', 'Driving'], shift }
    expect(matchReason(volunteer, opp)).toBe('Matches 1 of 2 skills; you are free on Mon.')
  })
  it('says when no skills are needed', () => {
    expect(matchReason(volunteer, { requiredSkills: [], shift })).toBe(
      'No special skills needed; you are free on Mon.',
    )
  })
  it('says when the shift is outside free times', () => {
    const opp = { requiredSkills: ['Cooking'], shift: { day: 'Tue', start: 13, end: 16 } }
    expect(matchReason(volunteer, opp)).toBe(
      'Matches 1 of 1 skill; this is outside your free times.',
    )
  })
  it('says when the volunteer is free for only part of the shift', () => {
    const opp = { requiredSkills: [], shift: { day: 'Mon', start: 11, end: 13 } }
    expect(matchReason(volunteer, opp)).toContain('free for part of this shift')
  })
  it('does not count a duplicated skill twice', () => {
    const opp = { requiredSkills: ['Cooking', 'cooking'], shift }
    expect(matchReason(volunteer, opp)).toContain('Matches 1 of 1 skill;')
  })
})

describe('sample opportunities', () => {
  it('are clearly labelled as sample data', () => {
    for (const o of SAMPLE_OPPORTUNITIES) expect(o.organisation.startsWith('Sample:')).toBe(true)
  })
  it('rank the kitchen shift first for a cook free on Monday afternoon', () => {
    const volunteer = { skills: ['Cooking'], availability: [{ day: 'Mon', band: 'afternoon' }] }
    const ranked = rankOpportunities(volunteer, SAMPLE_OPPORTUNITIES)
    expect(ranked[0].title).toBe('Community kitchen helper')
    expect(ranked[0].score).toBe(100)
  })
})
