import Image from "next/image"
import { Badge } from "@/components/ui/badge"

interface IAtivaBrandingProps {
  size?: "sm" | "md" | "lg"
  showTagline?: boolean
  showBadge?: boolean
  variant?: "horizontal" | "vertical"
}

export function IAtivaBranding({ 
  size = "md", 
  showTagline = true, 
  showBadge = false,
  variant = "horizontal" 
}: IAtivaBrandingProps) {
  const sizeClasses = {
    sm: { logo: 24, text: "text-sm", tagline: "text-xs" },
    md: { logo: 32, text: "text-lg", tagline: "text-sm" },
    lg: { logo: 48, text: "text-2xl", tagline: "text-lg" }
  }
  
  const currentSize = sizeClasses[size]
  
  if (variant === "vertical") {
    return (
      <div className="flex flex-col items-center text-center">
        <div className="relative mb-2" style={{ width: currentSize.logo, height: currentSize.logo }}>
          <Image
            src="/images/iativa-logo.png"
            alt="IAtiva IdeaNegocio"
            width={currentSize.logo}
            height={currentSize.logo}
            className="rounded object-contain"
          />
        </div>
        <div>
          <h3 className={`font-bold text-gray-900 ${currentSize.text}`}>IAtiva</h3>
          {showTagline && (
            <p className={`text-gray-600 ${currentSize.tagline}`}>IdeaNegocio</p>
          )}
          {showBadge && (
            <Badge variant="outline" className="mt-1 text-xs">
              Market Analyzer
            </Badge>
          )}
        </div>
      </div>
    )
  }
  
  return (
    <div className="flex items-center space-x-3">
      <div className="relative flex-shrink-0" style={{ width: currentSize.logo, height: currentSize.logo }}>
        <Image
          src="/images/iativa-logo.png"
          alt="IAtiva IdeaNegocio"
          width={currentSize.logo}
          height={currentSize.logo}
          className="rounded object-contain"
        />
      </div>
      <div className="flex flex-col">
        <h3 className={`font-bold text-gray-900 ${currentSize.text}`}>IAtiva IdeaNegocio</h3>
        {showTagline && (
          <p className={`text-gray-600 ${currentSize.tagline}`}>Palmira Market Analyzer</p>
        )}
        {showBadge && (
          <Badge variant="outline" className="mt-1 text-xs w-fit">
            Transformando datos en oportunidades
          </Badge>
        )}
      </div>
    </div>
  )
}