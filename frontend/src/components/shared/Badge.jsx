const Badge = ({ children, variant = 'default' }) => {
  const variants = {
    default: 'bg-border text-text-secondary',
    primary: 'bg-primary/20 text-primary',
    accent: 'bg-accent/20 text-accent',
    success: 'bg-success/20 text-success',
    warning: 'bg-warning/20 text-warning',
    danger: 'bg-danger/20 text-danger',
  }
  
  return (
    <span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${variants[variant]}`}>
      {children}
    </span>
  )
}

export default Badge
