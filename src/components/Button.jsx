export default function Button({ children, className = '', ...props }) {
  return (
    <button
      className={`rounded bg-teal-700 px-4 py-2 font-medium text-white hover:bg-teal-800 disabled:opacity-60 ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
