import { describe, it, expect } from 'vitest'
import { impactSummary, badgeProgress } from './impact.js'
import { BADGES } from '../config/badges.js'

const b = (status, org, start, end) => ({ status, organisation: org, shift: { day: 'Mon', start, end } })

describe('impactSummary (only completed shifts count)', () => {
  it('counts hours from completed shifts only', () => {
    const s = impactSummary([b('completed', 'A', 13, 16), b('booked', 'A', 9, 12), b('cancelled', 'B', 9, 17)])
    expect(s.hours).toBe(3)
    expect(s.shifts).toBe(1)
  })
  it('counts each organisation once', () => {
    const s = impactSummary([b('completed', 'A', 9, 10), b('completed', 'A', 10, 11), b('completed', 'B', 9, 10)])
    expect(s.organisations).toBe(2)
  })
  it('gives zero for a new volunteer', () => {
    expect(impactSummary([])).toMatchObject({ hours: 0, shifts: 0, organisations: 0 })
  })
})

describe('badgeProgress', () => {
  const find = (list, id) => list.find((x) => x.id === id)

  it('gives no badges to a new volunteer', () => {
    expect(badgeProgress(impactSummary([])).every((x) => !x.earned)).toBe(true)
  })
  it('awards the first-shift badge after one completed shift', () => {
    const p = badgeProgress(impactSummary([b('completed', 'A', 13, 16)]))
    expect(find(p, 'first-shift').earned).toBe(true)
    expect(find(p, 'five-shifts').earned).toBe(false)
  })
  it('awards the 10-hour badge at exactly 10 hours, not before', () => {
    expect(find(badgeProgress({ hours: 9.5, shifts: 2, organisations: 1 }), 'ten-hours').earned).toBe(false)
    expect(find(badgeProgress({ hours: 10, shifts: 2, organisations: 1 }), 'ten-hours').earned).toBe(true)
  })
  it('caps progress at the target so the bar never goes past 100%', () => {
    expect(find(badgeProgress({ hours: 25, shifts: 1, organisations: 1 }), 'ten-hours').value).toBe(10)
  })
  it('reads every badge from the settings file', () => {
    expect(badgeProgress(impactSummary([]))).toHaveLength(BADGES.length)
  })
})