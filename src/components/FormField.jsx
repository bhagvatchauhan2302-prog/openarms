import { forwardRef } from 'react'

// A labelled input with its error message, so every form looks and reads the same.
// forwardRef passes the input's ref to React Hook Form, which needs it to read the value.
const FormField = forwardRef(function FormField({ label, id, error, ...inputProps }, ref) {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="mb-1 block font-medium">
        {label}
      </label>
      <input
        ref={ref}
        id={id}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? `${id}-error` : undefined}
        className="w-full rounded border border-slate-300 px-3 py-2 focus:border-teal-700 focus:ring-2 focus:ring-teal-700 focus:outline-none"
        {...inputProps}
      />
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  )
})

export default FormField
