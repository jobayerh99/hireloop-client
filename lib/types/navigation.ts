import type { LucideIcon } from "lucide-react"

export type DashboardRole = "seeker" | "recruiter" | "admin"

export type DashboardMenuItem = {
    id: string
    name: string
    url: string
    icon: LucideIcon
}
