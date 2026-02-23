const LoadingSkeleton = ({ className = '' }) => {
  return (
    <div className={`animate-pulse bg-border rounded-xl ${className}`} />
  )
}

export default LoadingSkeleton
