import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Factory, Users, Edit } from "lucide-react"

export function LinesLabelling() {
  const productionLines = [
    {
      id: 4,
      name: "LABELLING",
      units: 7,
      personnel: 1,
      status: "warning",
      icon: "🏷️",
    }
  ]

return (
    <div className="">
          {productionLines.map((line) => (
            <div key={line.id} className="relative">
              <Card
                className={`transition-all hover:shadow-md ${
                  line.status === "warning" ? "border-orange-200 bg-orange-50" : "border-green-200 bg-green-50"
                }`}
              >
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <Badge variant={line.status === "warning" ? "destructive" : "default"} className="text-xs">
                      LINE {line.id}
                    </Badge>
                    <div className="flex items-center space-x-2">
                      <span className="text-lg">{line.icon}</span>
                      {/* <button className="p-1 hover:bg-gray-200 rounded transition-colors">
                        <Edit className="h-3 w-3 text-gray-500 hover:text-gray-700" />
                      </button> */}
                    </div>
                  </div>
                  <CardTitle className="text-sm font-medium text-gray-700">{line.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-center">
                    <div
                      className={`text-2xl font-bold ${
                        line.status === "warning" ? "text-orange-600" : "text-green-600"
                      }`}
                    >
                      {line.units}
                    </div>
                    <p className="text-xs text-gray-500">units</p>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-center space-x-1">
                    <Users className="h-3 w-3 text-gray-400" />
                    <span
                      className={`text-sm font-medium ${
                        line.status === "warning" ? "text-orange-600" : "text-gray-600"
                      }`}
                    >
                      {line.personnel} personnel
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
)
}