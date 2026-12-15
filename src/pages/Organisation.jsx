// Organisation tools are designed in Figma and planned in Log Task 4 (EX-05, EX-06).
export default function Organisation() {
  return (
    <section className="max-w-2xl">
      <h1 className="text-2xl font-bold">Organisation dashboard</h1>
      <p className="mt-2 text-slate-700">
        Organisation tools are designed in our Figma prototype and planned for the next sprints:
      </p>
      <ul className="mt-4 list-disc space-y-1 pl-6 text-slate-700">
        <li>Post opportunities and shifts, and see who has signed up (EX-05)</li>
        <li>Administrator verification before an organisation can publish (EX-06)</li>
      </ul>
      <p className="mt-4 text-sm text-slate-600">
        For now, an administrator adds sample opportunities so volunteers can test matching and booking.
      </p>
    </section>
  )
}