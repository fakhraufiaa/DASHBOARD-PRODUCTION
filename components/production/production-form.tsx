"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Package, Save, RotateCcw, Plus, Calendar, Hash, Type, Calculator, FileTypeIcon, BoxIcon } from "lucide-react"

export function ProductForm() {
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    total: "",
    created_at: "",
    updated_at: "",
    deleted_at: "",
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    // Simulate API call
    alert("Product data saved! (Frontend only)")
  }

  const handleReset = () => {
    setFormData({
      id: "",
      name: "",
      total: "",
      created_at: "",
      updated_at: "",
      deleted_at: "",
    })
  }

  const getCurrentDateTime = () => {
    return new Date().toISOString().slice(0, 16)
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-2">
        <Package className="h-6 w-6 text-blue-600" />
        <h1 className="text-2xl font-bold text-gray-900">Product Form</h1>
      </div>

      {/* Main Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BoxIcon className="h-5 w-5" />
            <span>Production</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Field */}
            <div className="space-y-2">
              <Label htmlFor="name" className="flex items-center space-x-2">
                {/* <Type className="h-4 w-4 text-gray-500" /> */}
                <span>Name</span>
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="Enter product name"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
              />
              <p className="text-xs text-gray-500">Product name or title</p>
            </div>


            {/* Total Field */}
            <div className="space-y-2">
              <Label htmlFor="total" className="flex items-center space-x-2">
                {/* <Calculator className="h-4 w-4 text-gray-500" /> */}
                <span>Total</span>
              </Label>
              <Input
                id="total"
                type="number"
                placeholder="Enter total quantity"
                value={formData.total}
                onChange={(e) => handleInputChange("total", e.target.value)}
              />
              <p className="text-xs text-gray-500">Total production</p>
            </div>

            <Separator />

            {/* Timestamp Fields */}
            {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="created_at" className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 text-green-500" />
                  <span>Created At</span>
                </Label>
                <Input
                  id="created_at"
                  type="datetime-local"
                  value={formData.created_at}
                  onChange={(e) => handleInputChange("created_at", e.target.value)}
                />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handleInputChange("created_at", getCurrentDateTime())}
                  className="w-full text-xs"
                >
                  Set Now
                </Button>
              </div>

              <div className="space-y-2">
                <Label htmlFor="updated_at" className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 text-blue-500" />
                  <span>Updated At</span>
                </Label>
                <Input
                  id="updated_at"
                  type="datetime-local"
                  value={formData.updated_at}
                  onChange={(e) => handleInputChange("updated_at", e.target.value)}
                />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handleInputChange("updated_at", getCurrentDateTime())}
                  className="w-full text-xs"
                >
                  Set Now
                </Button>
              </div>

              <div className="space-y-2">
                <Label htmlFor="deleted_at" className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 text-red-500" />
                  <span>Deleted At</span>
                </Label>
                <Input
                  id="deleted_at"
                  type="datetime-local"
                  value={formData.deleted_at}
                  onChange={(e) => handleInputChange("deleted_at", e.target.value)}
                />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handleInputChange("deleted_at", getCurrentDateTime())}
                  className="w-full text-xs"
                >
                  Set Now
                </Button>
              </div>
            </div> */}

            {/* <Separator /> */}

            {/* Form Actions */}
            <div className="flex space-x-4 pt-4">
              <Button type="submit" className="flex-1">
                <Save className="h-4 w-4 mr-2" />
                Save Product
              </Button>
              <Button type="button" variant="outline" onClick={handleReset}>
                <RotateCcw className="h-4 w-4 mr-2" />
                Reset
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Form Data Preview */}
      <Card className="border-gray-200 bg-gray-50">
        <CardHeader>
          <CardTitle className="text-sm font-medium text-gray-700">Form Data Preview</CardTitle>
        </CardHeader>
        <CardContent>
          <pre className="text-xs bg-white p-3 rounded border overflow-x-auto">{JSON.stringify(formData, null, 2)}</pre>
        </CardContent>
      </Card>
    </div>
  )
}
