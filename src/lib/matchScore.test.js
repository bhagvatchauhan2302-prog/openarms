import { describe, it, expect } from 'vitest'
import { skillsMatch, availabilityMatch, matchScore, rankOpportunities } from './matchScore.js'

// Shift times are decimal hours (14 = 2pm). Bands: morning 6-12, afternoon 12-17, evening 17-22.

describe('skillsMatch', () => {
  it('returns 1 when the volunteer has every required skill', () => {
    expect(skillsMatch(['first aid', 'cooking'], ['cooking'])).toBe(1)
  })
  it('returns the fraction of required skills the volunteer has', () => {
    expect(skillsMatch(['cooking'], ['cooking', 'driving'])).toBe(0.5)
  })
  it('returns 0 when the volunteer has none of the required skills', () => {
    expect(skillsMatch(['cooking'], ['driving'])).toBe(0)
  })
  it('returns 1 when the opportunity requires no skills', () => {
    expect(skillsMatch(['cooking'], [])).toBe(1)
  })
  it('ignores upper/lower case differences', () => {
    expect(skillsMatch(['Cooking'], ['cooking'])).toBe(1)
  })
  it('does not count duplicate required skills twice', () => {
    expect(skillsMatch(['cooking'], ['cooking', 'cooking', 'driving'])).toBe(0.5)
  })
})

describe('availabilityMatch', () => {
  const shift = { day: 'Mon', start: 13, end: 16 }
  it('returns 1 when the shift is fully inside an available band', () => {
    expect(availabilityMatch([{ day: 'Mon', band: 'afternoon' }], shift)).toBe(1)
  })
  it('returns 0 when the volunteer is free on a different day', () => {
    expect(availabilityMatch([{ day: 'Tue', band: 'afternoon' }], shift)).toBe(0)
  })
  it('returns 0 when the volunteer is free in a different band', () => {
    expect(availabilityMatch([{ day: 'Mon', band: 'morning' }], shift)).toBe(0)
  })
  it('returns the covered share when a shift crosses two bands', () => {
    // 11:00-13:00 = 1h morning + 1h afternoon; only morning is available
    const s = { day: 'Mon', start: 11, end: 13 }
    expect(availabilityMatch([{ day: 'Mon', band: 'morning' }], s)).toBe(0.5)
  })
  it('never returns more than 1 if the same band is listed twice', () => {
    const avail = [
      { day: 'Mon', band: 'afternoon' },
      { day: 'Mon', band: 'afternoon' },
    ]
    expect(availabilityMatch(avail, shift)).toBe(1)
  })
  it('returns 0 for a shift with no length', () => {
    expect(
      availabilityMatch([{ day: 'Mon', band: 'afternoon' }], { day: 'Mon', start: 14, end: 14 }),
    ).toBe(0)
  })
  it('returns 0 for an empty availability list', () => {
    expect(availabilityMatch([], shift)).toBe(0)
  })
})

describe('matchScore', () => {
  const volunteer = {
    skills: ['cooking'],
    availability: [{ day: 'Mon', band: 'afternoon' }],
  }
  const shift = { day: 'Mon', start: 13, end: 16 }

  it('returns 100 for a perfect match', () => {
    expect(matchScore(volunteer, { requiredSkills: ['cooking'] }, shift)).toBe(100)
  })
  it('weights skills 60% and availability 40%', () => {
    // skills 0 (needs driving), availability 1 -> 40
    expect(matchScore(volunteer, { requiredSkills: ['driving'] }, shift)).toBe(40)
    // skills 1, availability 0 -> 60
    const other = { day: 'Tue', start: 13, end: 16 }
    expect(matchScore(volunteer, { requiredSkills: ['cooking'] }, other)).toBe(60)
  })
  it('returns a whole number between 0 and 100', () => {
    const s = matchScore(volunteer, { requiredSkills: ['cooking', 'driving', 'first aid'] }, shift)
    expect(Number.isInteger(s)).toBe(true)
    expect(s).toBeGreaterThanOrEqual(0)
    expect(s).toBeLessThanOrEqual(100)
  })
  it('returns 0 for a volunteer with no skills and no availability', () => {
    expect(
      matchScore({ skills: [], availability: [] }, { requiredSkills: ['cooking'] }, shift),
    ).toBe(0)
  })
})

describe('rankOpportunities', () => {
  const volunteer = {
    skills: ['cooking'],
    availability: [{ day: 'Mon', band: 'afternoon' }],
  }
  it('sorts the best match first and adds the score to each item', () => {
    const items = [
      { id: 'a', requiredSkills: ['driving'], shift: { day: 'Mon', start: 13, end: 16 } },
      { id: 'b', requiredSkills: ['cooking'], shift: { day: 'Mon', start: 13, end: 16 } },
    ]
    const ranked = rankOpportunities(volunteer, items)
    expect(ranked.map((r) => r.id)).toEqual(['b', 'a'])
    expect(ranked[0].score).toBe(100)
  })
  it('does not change the original array order', () => {
    const items = [
      { id: 'a', requiredSkills: ['driving'], shift: { day: 'Mon', start: 13, end: 16 } },
      { id: 'b', requiredSkills: ['cooking'], shift: { day: 'Mon', start: 13, end: 16 } },
    ]
    rankOpportunities(volunteer, items)
    expect(items.map((i) => i.id)).toEqual(['a', 'b'])
  })
})
