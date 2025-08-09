import { IAtivaBranding } from "@/components/IAtivaBranding"

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold text-center">Mi Proyecto IAtiva</h1>
        
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h2 className="text-xl mb-4">Versión Horizontal Grande</h2>
          <IAtivaBranding size="lg" showBadge />
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h2 className="text-xl mb-4">Versión Vertical Mediana</h2>
          <IAtivaBranding variant="vertical" size="md" showTagline />
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h2 className="text-xl mb-4">Versión Pequeña</h2>
          <IAtivaBranding size="sm" />
        </div>
      </div>
    </div>
  )
}