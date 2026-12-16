import { USER_ROLE_META } from "@/lib/users/role"
import type { UserRole } from "@/lib/types/user"
import { cn } from "@/lib/utils"

type UserRoleBadgeProps = {
    role: UserRole
    className?: string
}

const badgeClassName =
    "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] leading-5 font-medium"

export function UserRoleBadge({ role, className }: UserRoleBadgeProps) {
    const { label, icon: Icon, badgeClassName: roleClassName } =
        USER_ROLE_META[role]

    return (
        <span className={cn(badgeClassName, roleClassName, className)}>
            <Icon className="size-3" aria-hidden="true" />
            {label}
        </span>
    )
}
