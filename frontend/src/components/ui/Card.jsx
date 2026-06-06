export default function Card({ className = '', children, ...rest }) {
  return (
    <div
      className={`rounded-2xl border border-app-border bg-white shadow-soft ${className}`}
      {...rest}
    >
      {children}
    </div>
  )
}
