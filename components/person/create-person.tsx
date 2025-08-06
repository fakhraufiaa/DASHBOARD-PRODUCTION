"use client"

import type React from "react"
import { useState } from "react"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"

import {
  Save,
  RotateCcw,
  BoxIcon,
  UserIcon,
  Menu,
} from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function PersonForm() {
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    email: "",
    roles: ["ADMIN"], // default data dummy
    password: "",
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
    alert("Product data saved! (Frontend only)")
  }

  const handleReset = () => {
    setFormData({
      id: "",
      name: "",
      email: "",
      roles: [],
      password: "",
    })
  }

  const roles = ["SUPERADMIN", "ADMIN"]

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-2">
        <UserIcon className="h-6 w-6 text-blue-600" />
        <h1 className="text-2xl font-bold text-gray-900">Create Person Name</h1>
      </div>

      {/* Main Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BoxIcon className="h-5 w-5" />
            <span>Person</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                type="text"
                placeholder="Enter name"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
              />
            </div>

            {/* Roles */}
            <div className="space-y-2">
              <Label htmlFor="roles" className="flex items-center space-x-2">
                <span>Roles</span>
              </Label>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-between"
                    id="roles"
                  >
                    {formData.roles.length > 0
                      ? formData.roles.join(", ")
                      : "Pilih Role"}
                    <Menu className="h-4 w-4 ml-2 text-muted-foreground" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-full">
                  {roles.map((role) => (
                    <DropdownMenuCheckboxItem
                      key={role}
                      checked={formData.roles.includes(role)}
                      onCheckedChange={(checked) => {
                        setFormData((prev) => {
                          const updatedRoles = checked
                            ? [...prev.roles, role]
                            : prev.roles.filter((r) => r !== role)
                          return { ...prev, roles: updatedRoles }
                        })
                      }}
                    >
                      {role}
                    </DropdownMenuCheckboxItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>


            {/* Password */}
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter password"
                value={formData.password}
                onChange={(e) => handleInputChange("password", e.target.value)}
              />
            </div>

            <Separator />

            {/* Form Actions */}
            <div className="flex space-x-4 pt-4">
              <Button type="submit" className="flex-1">
                <Save className="h-4 w-4 mr-2" />
                Save Person Name
              </Button>
              <Button type="button" variant="outline" onClick={handleReset}>
                <RotateCcw className="h-4 w-4 mr-2" />
                Reset
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Preview */}
      <Card className="border-gray-200 bg-gray-50">
        <CardHeader>
          <CardTitle className="text-sm font-medium text-gray-700">
            Form Data Preview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <pre className="text-xs bg-white p-3 rounded border overflow-x-auto">
            {JSON.stringify(formData, null, 2)}
          </pre>
        </CardContent>
      </Card>
    </div>
  )
}
