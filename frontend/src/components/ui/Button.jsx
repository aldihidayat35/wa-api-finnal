const VARIANTS = {
  primary:
    'bg-brand-green text-white hover:bg-brand-dark disabled:opacity-60',
  secondary:
    'border border-app-border bg-white text-app-text hover:bg-app-bg disabled:opacity-60',
  danger:
    'bg-red-500 text-white hover:bg-red-600 disabled:opacity-60',
  ghost:
    'bg-transparent text-app-muted hover:bg-app-bg hover:text-app-text disabled:opacity-60',
}

export default function Button({
  variant = 'primary',
  type = 'button',
  disabled = false,
  onClick,
  className = '',
  children,
  ...rest
}) {
  const variantClass = VARIANTS[variant] || VARIANTS.primary
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed ${variantClass} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}
