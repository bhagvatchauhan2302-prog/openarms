import { formatShift, shiftHours } from '../lib/opportunities.js'

// One opportunity on the Discover page. The match badge sits next to the title,
// as the Designer's Log 3 testing recommended.
export default function OpportunityCard({ opportunity, reason, booking, onBook, busy }) {
  const { title, organisation, location, shift, requiredSkills, score } = opportunity
  const tone =
    score >= 70
      ? 'bg-teal-700 text-white'
      : score >= 40
        ? 'bg-amber-200 text-amber-950'
        : 'bg-slate-200 text-slate-800'

  return (
    <article className="flex flex-col rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">{title}</h2>
          <p className="text-sm text-slate-600">{organisation}</p>
        </div>
        <span
          className={`shrink-0 rounded-full px-3 py-1 text-sm font-bold ${tone}`}
          aria-label={`${score} percent match`}
        >
          {score}% match
        </span>
      </div>
      <p className="mt-2 text-sm">
        {formatShift(shift)} · {shiftHours(shift)} h · {location}
      </p>
      {requiredSkills.length > 0 && (
        <ul className="mt-2 flex flex-wrap gap-1" aria-label="Skills needed">
          {requiredSkills.map((s) => (
            <li key={s} className="rounded-full bg-slate-100 px-2 py-0.5 text-xs">
              {s}
            </li>
          ))}
        </ul>
      )}
      <p className="mt-2 text-sm text-slate-700">{reason}</p>

      {booking && (
        <div className="mt-auto pt-3">
          <BookingAction state={booking} title={title} onBook={onBook} busy={busy} />
        </div>
      )}
    </article>
  )
}

function BookingAction({ state, title, onBook, busy }) {
  if (state.kind === 'booked')
    return <p className="font-medium text-teal-800">✓ Booked. See it in My schedule.</p>
  if (state.kind === 'full') return <p className="font-medium text-slate-600">Full</p>
  if (state.kind === 'clash')
    return <p className="text-sm text-amber-900">Clashes with your booking: {state.with}</p>
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-sm text-slate-600">
        {state.placesLeft} {state.placesLeft === 1 ? 'place' : 'places'} left
      </span>
      <button
        type="button"
        onClick={onBook}
        disabled={busy}
        aria-label={`Book ${title}`}
        className="rounded bg-teal-700 px-4 py-2 font-medium text-white hover:bg-teal-800 disabled:opacity-60"
      >
        {busy ? 'Booking…' : 'Book this shift'}
      </button>
    </div>
  )
}
