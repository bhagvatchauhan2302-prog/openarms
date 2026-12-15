import { formatShift, shiftHours } from '../lib/opportunities.js'

export default function OpportunityCard({ opportunity, reason, booking, onBook, busy }) {
  const { title, organisation, location, shift, requiredSkills, score } = opportunity
  const tone =
    score >= 70
      ? 'bg-green-50 text-green-700 ring-1 ring-green-200'
      : score >= 40
        ? 'bg-amber-50 text-amber-800 ring-1 ring-amber-200'
        : 'bg-gray-100 text-gray-700 ring-1 ring-gray-200'

  return (
    <article className="card-lift flex flex-col rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
          <p className="text-sm text-gray-500">{organisation}</p>
        </div>
        <span
          className={`shrink-0 rounded-full px-3 py-1 text-sm font-semibold ${tone}`}
          aria-label={`${score} percent match`}
        >
          {score}% match
        </span>
      </div>
      <p className="mt-3 text-sm text-gray-700">
        {formatShift(shift)} · {shiftHours(shift)} h · {location}
      </p>
      {requiredSkills.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Skills needed">
          {requiredSkills.map((s) => (
            <li key={s} className="rounded-full border border-green-200 bg-green-50 px-2.5 py-0.5 text-xs text-green-800">
              {s}
            </li>
          ))}
        </ul>
      )}
      <p className="mt-3 text-sm text-gray-600">{reason}</p>

      {booking && (
        <div className="mt-auto border-t border-gray-100 pt-4">
          <BookingAction state={booking} title={title} onBook={onBook} busy={busy} />
        </div>
      )}
    </article>
  )
}

function BookingAction({ state, title, onBook, busy }) {
  if (state.kind === 'booked') return <p className="font-medium text-green-700">✓ Booked. See it in My schedule.</p>
  if (state.kind === 'full') return <p className="font-medium text-gray-500">Full</p>
  if (state.kind === 'clash') return <p className="text-sm text-amber-800">Clashes with your booking: {state.with}</p>
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-sm text-gray-500">
        {state.placesLeft} {state.placesLeft === 1 ? 'place' : 'places'} left
      </span>
      <button
        type="button"
        onClick={onBook}
        disabled={busy}
        aria-label={`Book ${title}`}
        className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-green-700 focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2 disabled:opacity-60"
      >
        {busy ? 'Booking…' : 'Book this shift'}
      </button>
    </div>
  )
}