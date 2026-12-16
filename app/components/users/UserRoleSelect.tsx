"use client"

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

import type { UserRole } from "@/lib/types/user"
import { USER_ROLES } from "@/lib/users/constants"
import { normalizeUserRole, USER_ROLE_META } from "@/lib/users/role"
import { cn } from "@/lib/utils"

type UserRoleSelectProps = {
    value: UserRole
    onChange: (role: UserRole) => void
    userName: string
    className?: string
}

/** Row-level access control used by the admin user management table. */
export function UserRoleSelect({
    value,
    onChange,
    userName,
    className,
}: UserRoleSelectProps) {
    const current = USER_ROLE_META[value]
    const CurrentIcon = current.icon

    return (
        <Select
            value={value}
            onValueChange={(next) => onChange(normalizeUserRole(next))}
        >
            <SelectTrigger
                aria-label={`Change role for ${userName}`}
                title="Change role"
                className={cn(
                    "h-9 w-[136px] rounded-lg border-white/10 bg-[#1e1e21] px-2.5 text-[12px] text-[#ededef] dark:bg-[#1e1e21] dark:hover:bg-[#232327]",
                    className
                )}
            >
                <SelectValue>
                    <span className="inline-flex items-center gap-1.5">
                        <CurrentIcon
                            className="size-3.5 shrink-0"
                            aria-hidden="true"
                        />
                        {current.label}
                    </span>
                </SelectValue>
            </SelectTrigger>

            <SelectContent className="border border-white/10 bg-[#1e1e21] text-[#ededef]">
                {USER_ROLES.map((role) => {
                    const meta = USER_ROLE_META[role]
                    const Icon = meta.icon

                    return (
                        <SelectItem
                            key={role}
                            value={role}
                            className="text-[12px] focus:bg-white/10 focus:text-white"
                        >
                            <Icon
                                className="size-3.5 shrink-0"
                                aria-hidden="true"
                            />
                            {meta.label}
                        </SelectItem>
                    )
                })}
            </SelectContent>
        </Select>
    )
}
