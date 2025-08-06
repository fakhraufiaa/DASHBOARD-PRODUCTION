import { Factory, Calendar } from "lucide-react"
import { CardOne } from "@/components/card-one"
import { CardTwo } from "@/components/card-two"
import { ProductionLines } from "@/components/production-status"

export function ProductionDashboard() {
  const currentDate = new Date().toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Factory className="h-8 w-8 text-blue-600" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Production Dashboard</h1>
              <p className="text-sm text-gray-600">Danantara Indonesia</p>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Calendar className="h-4 w-4" />
          <span className="font-medium">{currentDate}</span>
        </div>
      </div>

      {/* Key Metrics */}
      <CardOne />

      {/* Production Lines */}
      <ProductionLines />

      {/* Logistics Status */}
      <CardTwo />
    </div>
  )
}
