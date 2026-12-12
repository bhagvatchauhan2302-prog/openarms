import { formatShift, shiftHours } from '../lib/opportunities.js'

// One opportunity on the Discover page. The match badge sits next to the title,
// as the Designer's Log 3 testing recommended.
export default function OpportunityCard({ opportunity, reason }) {
  const { title, organisation, location, shift, requiredSkills, score } = opportunity
  const tone =
    score >= 70
      ? 'bg-teal-700 text-white'
      : score >= 40
        ? 'bg-amber-200 text-amber-950'
        : 'bg-slate-200 text-slate-800'

  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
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
    </article>
  )
}
