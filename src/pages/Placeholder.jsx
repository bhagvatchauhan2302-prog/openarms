// Temporary page for a feature that is not built yet. Each one is replaced
// by the real screen when its story chunk is done (see the Log Task 4 plan).
export default function Placeholder({ title, story }) {
  return (
    <section>
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="mt-2 text-slate-600">Not built yet. Planned in story {story}.</p>
    </section>
  )
}
