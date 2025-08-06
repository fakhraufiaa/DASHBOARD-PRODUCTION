import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Package, Truck, CheckCircle } from "lucide-react"

export function CardTwo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card className="border-l-4 border-l-indigo-500">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-gray-600">Packaging</CardTitle>
          <Package className="h-4 w-4 text-indigo-500" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-indigo-600">10</div>
          <p className="text-xs text-gray-500 mt-1">units ready</p>
        </CardContent>
      </Card>

      <Card className="border-l-4 border-l-red-500">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-gray-600">Shipping</CardTitle>
          <Truck className="h-4 w-4 text-red-500" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-red-600">0</div>
          <p className="text-xs text-red-500 mt-1">pending shipment</p>
        </CardContent>
      </Card>

      <Card className="border-l-4 border-l-green-500">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-gray-600">Delivered Today</CardTitle>
          <CheckCircle className="h-4 w-4 text-green-500" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-green-600">57</div>
          <p className="text-xs text-gray-500 mt-1">units completed</p>
        </CardContent>
      </Card>
    </div>
  )
}
