interface BadgeProps {
  variant?: "default" | "secondary" | "destructive" | "outline"
  className?: string
  children: React.ReactNode
}

export function Badge({ 
  variant = "default", 
  className = "", 
  children 
}: BadgeProps) {
  const variants = {
    default: "bg-blue-600 text-white",
    secondary: "bg-gray-600 text-white", 
    destructive: "bg-red-600 text-white",
    outline: "border border-gray-300 bg-white text-gray-900"
  }
  
  const variantClass = variants[variant] || variants.default
  
  return (
    <div className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${variantClass} ${className}`}>
      {children}
    </div>
  )
}