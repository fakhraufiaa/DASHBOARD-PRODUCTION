"use client"

import type * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import {
  Factory,
  BarChart3,
  Users,
  Settings,
  Package,
  Truck,
  Calendar,
  FileText,
  AlertTriangle,
  Home,
  VoteIcon,
} from "lucide-react"

// Menu data untuk sidebar
const menuItems = [
  {
    title: "Dashboard",
    url: "/",
    icon: Home,
  },
  {
    title: "Production",
    icon: Factory,
    items: [
      {
        title: "Product",
        url: "/production/target",
      },
      {
        title: "Process",
        url: "/production/process",
      },
      {
        title: "Log",
        url: "/production/process/log",
      },
      // {
      //   title: "Quality Control",
      //   url: "/dashboard/production/qc",
      // },
      // {
      //   title: "Maintenance",
      //   url: "/dashboard/production/maintenance",
      // },
    ],
  },
  // {
  //   title: "Analytics",
  //   icon: BarChart3,
  //   items: [
  //     {
  //       title: "Performance",
  //       url: "/dashboard/analytics/performance",
  //     },
  //     {
  //       title: "Reports",
  //       url: "/dashboard/analytics/reports",
  //     },
  //     {
  //       title: "Trends",
  //       url: "/dashboard/analytics/trends",
  //     },
  //   ],
  // },
  // {
  //   title: "Inventory",
  //   icon: Package,
  //   items: [
  //     {
  //       title: "Raw Materials",
  //       url: "/dashboard/inventory/materials",
  //     },
  //     {
  //       title: "Finished Goods",
  //       url: "/dashboard/inventory/finished",
  //     },
  //     {
  //       title: "Stock Levels",
  //       url: "/dashboard/inventory/stock",
  //     },
  //   ],
  // },
  // {
  //   title: "Logistics",
  //   icon: Truck,
  //   items: [
  //     {
  //       title: "Shipping",
  //       url: "/dashboard/logistics/shipping",
  //     },
  //     {
  //       title: "Delivery",
  //       url: "/dashboard/logistics/delivery",
  //     },
  //     {
  //       title: "Tracking",
  //       url: "/dashboard/logistics/tracking",
  //     },
  //   ],
  // },
  {
    title: "Lines Production",
    icon: VoteIcon,
    items: [
      {
        title: "WIRING",
        url: "/lines/wiring",
      },
      {
        title: "ASSY MAIN",
        url: "/lines/assy",
      },
      {
        title: "QC BATTERY",
        url: "/lines/qc",
      },
      {
        title: "LABELLING",
        url: "/lines/label",
      },
      {
        title: "FINAL QC",
        url: "/lines/finalQc",
      },
      // {
      //   title: "Shifts",
      //   url: "/dashboard/personnel/shifts",
      // },
      // {
      //   title: "Performance",
      //   url: "/dashboard/personnel/performance",
      // },
    ],
  },
  {
    title: "Personnel",
    icon: Users,
    items: [
      {
        title: "Staff Production",
        url: "/personnel/staff",
      },
      // {
      //   title: "Shifts",
      //   url: "/dashboard/personnel/shifts",
      // },
      // {
      //   title: "Performance",
      //   url: "/dashboard/personnel/performance",
      // },
    ],
  },
  // {
  //   title: "Schedule",
  //   url: "/dashboard/schedule",
  //   icon: Calendar,
  // },
  // {
  //   title: "Reports",
  //   url: "/dashboard/reports",
  //   icon: FileText,
  // },
  // {
  //   title: "Alerts",
  //   url: "/dashboard/alerts",
  //   icon: AlertTriangle,
  // },
  // {
  //   title: "Settings",
  //   url: "/dashboard/settings",
  //   icon: Settings,
  // },
]

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname()

  return (
    <Sidebar variant="inset" {...props}>
      <SidebarHeader>
        <div className="flex items-center justify-between px-4 py-2">
          <div className="flex items-center space-x-2">
            <Factory className="h-8 w-8 text-blue-600" />
            <div>
              <h2 className="text-lg font-bold text-gray-900">Danantara</h2>
              <p className="text-xs text-gray-600">Production System</p>
            </div>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  {item.items ? (
                    // Menu dengan submenu
                    <div>
                      <SidebarMenuButton className="w-full justify-start">
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                      <div className="ml-6 mt-1 space-y-1">
                        {item.items.map((subItem) => (
                          <SidebarMenuButton
                            key={subItem.title}
                            asChild
                            isActive={pathname === subItem.url}
                            className="text-sm"
                          >
                            <Link href={subItem.url}>
                              <span>{subItem.title}</span>
                            </Link>
                          </SidebarMenuButton>
                        ))}
                      </div>
                    </div>
                  ) : (
                    // Menu tanpa submenu
                    <SidebarMenuButton asChild isActive={pathname === item.url}>
                      <Link href={item.url}>
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  )}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <div className="px-4 py-2 text-xs text-gray-500">
          <p>© 2025 Danantara Indonesia</p>
          <p>Production Management v2.0</p>
        </div>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  )
}
