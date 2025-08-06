"use client"

import { useState } from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Factory } from "lucide-react"

const processData = [
  {
    id: 1,
    code: "BPA0825-0001", 
    productId: 1001, 
    process: "WIRING",
    isDone: "false",
    created_at: "2025-01-15T08:30:00",
  },
  {
    id: 2,
    code: "BPA0825-0002",
    productId: 1001,
    process: "WIRING",
    isDone: "true",
    created_at: "2025-01-15T07:00:00",
  },
   {
    id: 3,
    code: "BPA0825-0002", 
    productId: 1001, 
    process: "ASSY",
    isDone: "true",
    created_at: "2025-01-15T07:30:00",
  },
   {
    id: 4,
    code: "BPA0825-0002", 
    productId: 1001, 
    process: "QC",
    isDone: "false",
    created_at: "2025-01-15T08:30:00",
  },
  {
    id: 5,
    code: "BPA1025-0001",
    productId: 1002,
    process: "WIRING",
    isDone: "false",
    created_at: "2025-01-15T08:30:00",
  },
  {
    id: 6,
    code: "MCB0126-0001",
    productId: 1003,
    process: "WIRING",
    isDone: "false",
    created_at: "2025-01-15T08:30:00",
  },
]

const uniqueProcesses = Array.from(new Set(processData.map(p => p.process)))
// const uniqueProductionIds = Array.from(new Set(processData.map(p => p.productId)))

export function ProductionProcessLog() {
  const [data] = useState(processData)
  const [processFilter, setProcessFilter] = useState("")
  const [productionIdFilter, setProductionIdFilter] = useState("")
  const [statusFilter, setStatusFilter] = useState("")
  const [page, setPage] = useState(1)

  const handleNext = (item: typeof processData[0]) => {
    alert(`Next process for Production ID ${item.productId} from ${item.process} (frontend only)`)
  }

  const renderStatusBadge = (isDone: string) => {
    return (
      <Badge
        variant={isDone === "true" ? "default" : "outline"}
        className={isDone === "true" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"}
      >
        {isDone === "true" ? "Done" : "In Progress"}
      </Badge>
    )
  }

  // Filter Logic
  const filteredData = data.filter((item) => {
    return (
      (processFilter === "" || item.process === processFilter) &&
      (productionIdFilter === "" || item.productId.toString() === productionIdFilter) &&
      (statusFilter === "" || item.isDone === statusFilter)
    )
  })

  const itemsPerPage = 10
  const paginatedData = filteredData.slice((page - 1) * itemsPerPage, page * itemsPerPage)
  const totalPages = Math.ceil(filteredData.length / itemsPerPage)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Factory className="h-6 w-6 text-blue-600" />
          <h1 className="text-2xl font-bold text-gray-900">Log Process Production</h1>
        </div>
      </div>

      {/* Filter Section */}
      <div className="flex space-x-4">
        <select
          value={processFilter}
          onChange={(e) => setProcessFilter(e.target.value)}
          className="border px-2 py-1 rounded"
        >
          <option value="">All Processes</option>
          {uniqueProcesses.map((process) => (
            <option key={process} value={process}>
              {process}
            </option>
          ))}
        </select>

        {/* <select
          value={productionIdFilter}
          onChange={(e) => setProductionIdFilter(e.target.value)}
          className="border px-2 py-1 rounded"
        >
          <option value="">All Production IDs</option>
          {uniqueProductionIds.map((id) => (
            <option key={id} value={id}>
              {id}
            </option>
          ))}
        </select> */}

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border px-2 py-1 rounded"
        >
          <option value="">All Status</option>
          <option value="true">Done</option>
          <option value="false">In Progress</option>
        </select>
      </div>

      {/* Table */}
      <Card>
        <CardHeader>
          <CardTitle>Process Log</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Product ID</TableHead>
                  <TableHead>Process</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Start</TableHead>
                  {/* <TableHead>End</TableHead> */}
                  <TableHead className="text-center">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedData.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>{item.id}</TableCell>
                    <TableCell>{item.code}</TableCell>
                    <TableCell>{item.process}</TableCell>
                    <TableCell>{renderStatusBadge(item.isDone)}</TableCell>
                    <TableCell>{new Date(item.created_at).toLocaleString()}</TableCell>
                    {/* <TableCell>{new Date(item.updated_at).toLocaleString()}</TableCell> */}
                    <TableCell className="text-center">
                      <Button
                        className="mr-2"
                        variant="default"
                        onClick={() => handleNext(item)}
                        disabled={item.isDone === "true"}
                      >
                        Next
                      </Button>
                      
                      {/* <Button 
                            variant="default"
                            onClick={() => alert(`Log for ${item.code} (frontend only)`)}
                        >
                            Log
                        </Button> */}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Pagination Controls */}
          <div className="flex justify-between mt-4">
            <Button
              variant="outline"
              disabled={page === 1}
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
            >
              Previous
            </Button>
            <span className="text-sm text-muted-foreground">
              Page {page} of {totalPages}
            </span>
            <Button
              variant="outline"
              disabled={page === totalPages}
              onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
            >
              Next
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
