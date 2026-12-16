import {
    Building2,
    ShieldCheck,
    UserRoundSearch,
    type LucideIcon,
} from "lucide-react"

import type { UserRole } from "@/lib/types/user"

type UserRoleMeta = {
    label: string
    icon: LucideIcon
    badgeClassName: string
    avatarClassName: string
}

export const USER_ROLE_META: Record<UserRole, UserRoleMeta> = {
    seeker: {
        label: "Seeker",
        icon: UserRoundSearch,
        badgeClassName: "border-[#22c55e]/20 bg-[#22c55e]/14 text-[#4ade80]",
        avatarClassName: "bg-[#22c55e]/15 text-[#4ade80]",
    },
    recruiter: {
        label: "Recruiter",
        icon: Building2,
        badgeClassName: "border-[#60a5fa]/20 bg-[#60a5fa]/14 text-[#60a5fa]",
        avatarClassName: "bg-[#60a5fa]/15 text-[#60a5fa]",
    },
    admin: {
        label: "Admin",
        icon: ShieldCheck,
        badgeClassName: "border-[#c3c0ff]/20 bg-[#c3c0ff]/14 text-[#c3c0ff]",
        avatarClassName: "bg-[#5c53fe]/20 text-[#c3c0ff]",
    },
}

export function isUserRole(value: unknown): value is UserRole {
    return (
        value === "seeker" || value === "recruiter" || value === "admin"
    )
}

/** Maps legacy or plugin-default roles to the closest app role. */
export function normalizeUserRole(value: unknown): UserRole {
    return isUserRole(value) ? value : "seeker"
}
