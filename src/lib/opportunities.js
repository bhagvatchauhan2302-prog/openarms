import { addDoc, collection, getDocs, serverTimestamp } from 'firebase/firestore'
import { db } from './firebase.js'
import { availabilityMatch } from './matchScore.js'

export async function listOpportunities() {
  const snap = await getDocs(collection(db, 'opportunities'))
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
}

export function formatHour(hour) {
  const h = Math.floor(hour)
  const m = Math.round((hour - h) * 60)
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}

export function formatShift(shift) {
return `${shift.day} ${formatHour(shift.start)}-${formatHour(shift.end)}`
}

export function shiftHours(shift) {
  return Math.max(0, shift.end - shift.start)
}

export function matchReason(volunteer, opportunity) {
  const have = new Set(volunteer.skills.map((s) => s.trim().toLowerCase()))
  const required = [...new Set(opportunity.requiredSkills.map((s) => s.trim().toLowerCase()))]
  const matched = required.filter((s) => have.has(s))
  const covered = availabilityMatch(volunteer.availability, opportunity.shift)

  const skillsText =
    required.length === 0
      ? 'No special skills needed'
      : `Matches ${matched.length} of ${required.length} ${required.length === 1 ? 'skill' : 'skills'}`
  const timeText =
    covered >= 1
      ? `you are free on ${opportunity.shift.day}`
      : covered > 0
        ? 'you are free for part of this shift'
        : 'this is outside your free times'

  return `${skillsText}; ${timeText}.`
}

export const SAMPLE_OPPORTUNITIES = [
  { title: 'Community kitchen helper', organisation: 'Sample: Riverside Food Hub', location: 'Newcastle city centre', description: 'Help prepare and serve hot meals.', requiredSkills: ['Cooking'], shift: { day: 'Mon', start: 13, end: 16 }, capacity: 4 },
  { title: 'Food parcel driver', organisation: 'Sample: Riverside Food Hub', location: 'Gateshead', description: 'Deliver food parcels to families at home.', requiredSkills: ['Driving'], shift: { day: 'Wed', start: 10, end: 12 }, capacity: 2 },
  { title: 'Homework club tutor', organisation: 'Sample: Byker Youth Project', location: 'Byker', description: 'Support children aged 8 to 11 with reading and maths.', requiredSkills: ['Tutoring'], shift: { day: 'Tue', start: 16, end: 18 }, capacity: 3 },
  { title: 'Park clean-up and planting', organisation: 'Sample: Green Spaces North East', location: 'Leazes Park', description: 'Litter picking and planting bulbs. Gloves provided.', requiredSkills: ['Gardening'], shift: { day: 'Sat', start: 9, end: 12 }, capacity: 10 },
  { title: 'Charity fun-run marshal', organisation: 'Sample: Tyne Charity Events', location: 'Town Moor', description: 'Guide runners and cheer them on. No experience needed.', requiredSkills: [], shift: { day: 'Sun', start: 8, end: 12 }, capacity: 20 },
  { title: 'Digital skills drop-in', organisation: 'Sample: Heaton Community Library', location: 'Heaton', description: 'Help older people use phones, email and video calls.', requiredSkills: ['IT support', 'Languages'], shift: { day: 'Thu', start: 18, end: 20 }, capacity: 3 },
]

export async function addSampleOpportunities() {
  for (const opp of SAMPLE_OPPORTUNITIES) {
    await addDoc(collection(db, 'opportunities'), { ...opp, booked: 0, createdAt: serverTimestamp() })
  }
  return SAMPLE_OPPORTUNITIES.length
}