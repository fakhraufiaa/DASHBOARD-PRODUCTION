export type ProductionItem = {
  id: number
  name: string
  total: number
  remaining: number
  onprocess: number
  status: "active" | "completed" | "warning" | "inactive"
  created_at: string
  updated_at: string
  deleted_at: string | null
}

export let productionData: ProductionItem[] = [
  {
    id: 1,
    name: "Battery Pack A",
    total: 100,
    remaining: 40,
    onprocess: 20,
    status: "active",
    created_at: "2025-01-01T10:00:00Z",
    updated_at: "2025-01-10T10:00:00Z",
    deleted_at: null,
  },
  {
    id: 2,
    name: "Cooling Unit B",
    total: 80,
    remaining: 0,
    onprocess: 0,
    status: "completed",
    created_at: "2025-01-01T10:00:00Z",
    updated_at: "2025-01-10T10:00:00Z",
    deleted_at: null,
  },
  {
    id: 3,
    name: "Power System C",
    total: 120,
    remaining: 50,
    onprocess: 10,
    status: "active",
    created_at: "2025-01-01T10:00:00Z",
    updated_at: "2025-01-10T10:00:00Z",
    deleted_at: null,
  },
  {
    id: 4,
    name: "Module D",
    total: 90,
    remaining: 60,
    onprocess: 5,
    status: "active",
    created_at: "2025-01-01T10:00:00Z",
    updated_at: "2025-01-10T10:00:00Z",
    deleted_at: null,
  },
  {
    id: 5,
    name: "Inverter E",
    total: 50,
    remaining: 25,
    onprocess: 10,
    status: "warning",
    created_at: "2025-01-01T10:00:00Z",
    updated_at: "2025-01-10T10:00:00Z",
    deleted_at: null,
  },
]
