// Badge rules (EX-04). Kept in one settings file, as planned in Log Task 2 and Log Task 4,
// so they can be changed without touching the screens.
// Each badge looks at one measure from the impact summary and needs a target value.
export const BADGES = [
  {
    id: 'first-shift',
    name: 'First shift',
    description: 'Complete your first shift',
    measure: 'shifts',
    target: 1,
  },
  {
    id: 'five-shifts',
    name: 'Regular helper',
    description: 'Complete 5 shifts',
    measure: 'shifts',
    target: 5,
  },
  {
    id: 'ten-hours',
    name: '10 hours',
    description: 'Give 10 hours of your time',
    measure: 'hours',
    target: 10,
  },
  {
    id: 'three-orgs',
    name: 'Community connector',
    description: 'Help 3 different organisations',
    measure: 'organisations',
    target: 3,
  },
]
