// OpenArms matching: version 2 (after fixing the five failing tests)
const BANDS = {
  morning: [6, 12],
  afternoon: [12, 17],
  evening: [17, 22],
}

const clean = (skill) => skill.trim().toLowerCase()

export function skillsMatch(volunteerSkills, requiredSkills) {
  const required = new Set(requiredSkills.map(clean))
  if (required.size === 0) return 1 // nothing required, so nothing is missing
  const have = new Set(volunteerSkills.map(clean))
  let matched = 0
  for (const skill of required) {
    if (have.has(skill)) matched++
  }
  return matched / required.size
}

export function availabilityMatch(availability, shift) {
  const length = shift.end - shift.start
  if (length <= 0) return 0
  // count each day+band once, so a duplicated slot cannot be counted twice
  const slots = new Set(availability.filter((s) => s.day === shift.day).map((s) => s.band))
  let covered = 0
  for (const band of slots) {
    const [bandStart, bandEnd] = BANDS[band]
    covered += Math.max(0, Math.min(bandEnd, shift.end) - Math.max(bandStart, shift.start))
  }
  return covered / length
}

export function matchScore(volunteer, opportunity, shift) {
  const skills = skillsMatch(volunteer.skills, opportunity.requiredSkills)
  const avail = availabilityMatch(volunteer.availability, shift)
  return Math.round((0.6 * skills + 0.4 * avail) * 100)
}

export function rankOpportunities(volunteer, opportunities) {
  return opportunities
    .map((o) => ({ ...o, score: matchScore(volunteer, o, o.shift) }))
    .sort((a, b) => b.score - a.score)
}
