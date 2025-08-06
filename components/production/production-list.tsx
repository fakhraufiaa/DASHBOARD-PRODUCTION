"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Factory, Search, Plus, MoreHorizontal, Edit, Trash2, Play, ArrowUpDown, Filter } from "lucide-react"

// Sample production data with new fields
const productionData = [
  {
    id: 1001,
    code: "BPA0825",
    batch: "A01",
    name: "Battery Pack Assembly",
    total: 10,
    remaining: 2,
    onprocess: 8,
    status: "warning",
    created_at: "2025-01-15T08:30:00",
    updated_at: "2025-01-31T14:20:00",
    deleted_at: null,
  },
  {
    id: 1002,
    code: "BPA1025",
    batch: "B02",
    name: "Battery Pack Assembly", // same name, different batch
    total: 20,
    remaining: 10,
    onprocess: 10,
    status: "active",
    created_at: "2025-02-01T10:00:00",
    updated_at: "2025-02-10T15:00:00",
    deleted_at: null,
  },
  {
    id: 1003,
    code: "MCB0126",
    batch: "A01",
    name: "Main Circuit Board",
    total: 5,
    remaining: 0,
    onprocess: 5,
    status: "active",
    created_at: "2025-01-16T09:15:00",
    updated_at: "2025-01-31T16:45:00",
    deleted_at: null,
  },
  // ...rest of the original items
]

type ProductionItem = (typeof productionData)[0]

export function ProductionList() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [sortField, setSortField] = useState<keyof ProductionItem>("name")
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc")
  const [selectedItem, setSelectedItem] = useState<ProductionItem | null>(null)
  const [processAmount, setProcessAmount] = useState("")
  const [isProcessModalOpen, setIsProcessModalOpen] = useState(false)

  // Filter and sort data
  const filteredData = productionData
    .filter((item) => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || item.code.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesStatus = statusFilter === "all" || item.status === statusFilter
      return matchesSearch && matchesStatus
    })
    .sort((a, b) => {
      const aValue = a[sortField]
      const bValue = b[sortField]

      if (typeof aValue === "string" && typeof bValue === "string") {
        return sortDirection === "asc" ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue)
      }

      if (typeof aValue === "number" && typeof bValue === "number") {
        return sortDirection === "asc" ? aValue - bValue : bValue - aValue
      }

      return 0
    })

  const handleSort = (field: keyof ProductionItem) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortDirection("asc")
    }
  }

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      active: { variant: "default" as const, color: "bg-green-100 text-green-800" },
      completed: { variant: "secondary" as const, color: "bg-blue-100 text-blue-800" },
      warning: { variant: "destructive" as const, color: "bg-yellow-100 text-yellow-800" },
      inactive: { variant: "outline" as const, color: "bg-gray-100 text-gray-800" },
      // maintenance: { variant: "outline" as const, color: "bg-orange-100 text-orange-800" },
    }

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.inactive

    return (
      <Badge variant={config.variant} className={config.color}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    )
  }

  const handleDelete = (item: ProductionItem) => {
    console.log("Delete item:", item.name)
    alert(`Delete "${item.name}" (Frontend only)`)
  }

  const handleEdit = (item: ProductionItem) => {
    console.log("Edit item:", item.name)
    alert(`Edit "${item.name}" (Frontend only)`)
  }

  const handleStartProcess = (item: ProductionItem) => {
    setSelectedItem(item)
    setProcessAmount("")
    setIsProcessModalOpen(true)
  }

  const handleProcessSubmit = () => {
    if (selectedItem && processAmount) {
      console.log(`Start process for ${selectedItem.name}: ${processAmount} units`)
      alert(`Started processing ${processAmount} units of "${selectedItem.name}" (Frontend only)`)
      setIsProcessModalOpen(false)
      setSelectedItem(null)
      setProcessAmount("")
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Factory className="h-6 w-6 text-blue-600" />
          <h1 className="text-2xl font-bold text-gray-900">Production Name List</h1>
        </div>
        <a href="create">
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add New Production
        </Button>
        </a>
        
      </div>

      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Filters & Search</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search by name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline">
                    <Filter className="h-4 w-4 mr-2" />
                    Status: {statusFilter === "all" ? "All" : statusFilter}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuLabel>Filter by Status</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => setStatusFilter("all")}>All Status</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setStatusFilter("active")}>Active</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setStatusFilter("completed")}>Completed</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setStatusFilter("warning")}>Warning</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setStatusFilter("inactive")}>Inactive</DropdownMenuItem>
                  {/* <DropdownMenuItem onClick={() => setStatusFilter("maintenance")}>Maintenance</DropdownMenuItem> */}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Production Table */}
      <Card>
        <CardHeader>
          <CardTitle>Production Name ({filteredData.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>
                    <Button variant="ghost" onClick={() => handleSort("code")} className="h-auto p-0 font-semibold">
                      Code
                      <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                  </TableHead>
                  <TableHead>
                    <Button variant="ghost" onClick={() => handleSort("name")} className="h-auto p-0 font-semibold">
                      Name
                      <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                  </TableHead>
                  <TableHead>
                    <Button variant="ghost" onClick={() => handleSort("status")} className="h-auto p-0 font-semibold">
                      Status
                      <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                  </TableHead>
                  <TableHead className="text-center">
                    <Button variant="ghost" onClick={() => handleSort("total")} className="h-auto p-0 font-semibold">
                      Total
                      <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                  </TableHead>
                  <TableHead className="text-center">
                    <Button
                      variant="ghost"
                      onClick={() => handleSort("remaining")}
                      className="h-auto p-0 font-semibold"
                    >
                      Remaining
                      <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                  </TableHead>
                  <TableHead className="text-center">
                    <Button
                      variant="ghost"
                      onClick={() => handleSort("onprocess")}
                      className="h-auto p-0 font-semibold"
                    >
                      On Process
                      <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                  </TableHead>
                  <TableHead className="text-center">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredData.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                      No production items found
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredData.map((item) => (
                    <TableRow key={item.id} className={item.deleted_at ? "opacity-50" : ""}>
                      <TableCell className="font-mono text-sm text-gray-700">{item.code}</TableCell>
                      <TableCell className="font-medium">
                        <div className="flex flex-col">
                          <span>{item.name}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          {getStatusBadge(item.status)}
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <span className="font-semibold text-lg text-blue-600">{item.total.toLocaleString()}</span>
                      </TableCell>
                      <TableCell className="text-center">
                        <span className="font-semibold text-lg text-orange-600">{item.remaining.toLocaleString()}</span>
                      </TableCell>
                      <TableCell className="text-center">
                        <span className="font-semibold text-lg text-green-600">{item.onprocess.toLocaleString()}</span>
                      </TableCell>
                      <TableCell className="text-center">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <span className="sr-only">Open menu</span>
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => handleEdit(item)}>
                              <Edit className="mr-2 h-4 w-4" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleStartProcess(item)} disabled={item.remaining === 0}>
                              <Play className="mr-2 h-4 w-4" />
                              Start Process
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <DropdownMenuItem
                                  className="text-red-600 focus:text-red-600"
                                  onSelect={(e) => e.preventDefault()}
                                >
                                  <Trash2 className="mr-2 h-4 w-4" />
                                  Delete
                                </DropdownMenuItem>
                              </AlertDialogTrigger>
                              <AlertDialogContent>
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    This action cannot be undone. This will permanently delete the production item "
                                    {item.name}".
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                                  <AlertDialogAction
                                    onClick={() => handleDelete(item)}
                                    className="bg-red-600 hover:bg-red-700"
                                  >
                                    Delete
                                  </AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Start Process Modal */}
      <Dialog open={isProcessModalOpen} onOpenChange={setIsProcessModalOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Start Process</DialogTitle>
            <DialogDescription>Enter the amount you want to process for "{selectedItem?.name}"</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="available">Available to Process</Label>
              <Input
                id="available"
                value={selectedItem?.remaining.toLocaleString() || "0"}
                disabled
                className="font-semibold text-orange-600"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="process-amount">Amount to Process</Label>
              <Input
                id="process-amount"
                type="number"
                placeholder="Enter amount"
                value={processAmount}
                onChange={(e) => setProcessAmount(e.target.value)}
                max={selectedItem?.remaining || 0}
                min="1"
              />
              <p className="text-xs text-gray-500">Maximum: {selectedItem?.remaining.toLocaleString()} units</p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsProcessModalOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleProcessSubmit}
              disabled={
                !processAmount ||
                Number.parseInt(processAmount) <= 0 ||
                Number.parseInt(processAmount) > (selectedItem?.remaining || 0)
              }
            >
              <Play className="h-4 w-4 mr-2" />
              Start Process
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-blue-600">{filteredData.length}</div>
            <p className="text-sm text-gray-600">Total Items</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-green-600">
              {filteredData.reduce((sum, item) => sum + item.onprocess, 0).toLocaleString()}
            </div>
            <p className="text-sm text-gray-600">On Process</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-orange-600">
              {filteredData.reduce((sum, item) => sum + item.remaining, 0).toLocaleString()}
            </div>
            <p className="text-sm text-gray-600">Remaining</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-purple-600">
              {filteredData.reduce((sum, item) => sum + item.total, 0).toLocaleString()}
            </div>
            <p className="text-sm text-gray-600">Total Units</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
