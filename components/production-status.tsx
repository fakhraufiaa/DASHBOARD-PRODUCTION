import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Factory, Users, Edit } from "lucide-react"
import { LinesWiring } from "./lines-wiring"
import { LinesAssy } from "./lines-assy"
import { LinesQc } from "./lines-qc"
import { LinesLabelling } from "./lines-labelling"
import { LinesFinalQc } from "./lines-final-qc" 

export function ProductionLines() {
  const productionLines = [
    {
      id: 1,
      name: "WIRING",
      units: 16,
      personnel: 10,
      status: "active",
      icon: "⚡",
    },
    {
      id: 2,
      name: "ASSY MAIN",
      units: 22,
      personnel: 4,
      status: "active",
      icon: "🔧",
    },
    {
      id: 3,
      name: "QC BATTERY",
      units: 22,
      personnel: 4,
      status: "active",
      icon: "🔋",
    },
    {
      id: 4,
      name: "LABELLING",
      units: 7,
      personnel: 1,
      status: "warning",
      icon: "🏷️",
    },
    {
      id: 5,
      name: "FINAL QC",
      units: 28,
      personnel: 2,
      status: "active",
      icon: "✅",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Factory className="h-5 w-5" />
          <span>Production Lines Status</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <LinesWiring />
        <LinesAssy />
        <LinesQc />
        <LinesLabelling />
        <LinesFinalQc />
        </div>
        
      </CardContent>
    </Card>
  )
}
