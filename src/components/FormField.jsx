export default function FormField({ label, name, error, as: Input = 'input', ...props }) {
  const errorId = `${name}-error`

  return (
    <div className="space-y-1">
      <label htmlFor={name} className="block font-semibold">
        {label}
      </label>
      <Input
        id={name}
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className="w-full rounded-lg border border-slate bg-white px-3 py-3 aria-invalid:border-danger"
        {...props}
      />
      {error && (
        <p id={errorId} className="error-text">
          {error}
        </p>
      )}
    </div>
  )
}
