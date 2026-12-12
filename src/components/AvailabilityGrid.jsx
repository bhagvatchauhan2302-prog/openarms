import { BANDS, DAYS, hasSlot } from '../lib/profile.js'

// Day × band grid (EX-01.4). Each cell is a real checkbox, so it works with keyboard and screen readers.
export default function AvailabilityGrid({ value, onToggle }) {
  return (
    <div className="overflow-x-auto">
      <table className="border-collapse text-sm">
        <caption className="sr-only">Weekly availability</caption>
        <thead>
          <tr>
            <th scope="col" className="p-2 text-left">
              Day
            </th>
            {BANDS.map((band) => (
              <th key={band} scope="col" className="p-2 capitalize">
                {band}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {DAYS.map((day) => (
            <tr key={day} className="border-t border-slate-200">
              <th scope="row" className="p-2 text-left">
                {day}
              </th>
              {BANDS.map((band) => (
                <td key={band} className="p-2 text-center">
                  <input
                    type="checkbox"
                    aria-label={`${day} ${band}`}
                    className="h-5 w-5 accent-teal-700"
                    checked={hasSlot(value, day, band)}
                    onChange={() => onToggle(day, band)}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
