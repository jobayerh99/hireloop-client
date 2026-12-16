import { cn } from "@/lib/utils"

type UserStatusBadgeProps = {
    banned: boolean
    className?: string
}

export function UserStatusBadge({ banned, className }: UserStatusBadgeProps) {
    return (
        <span
            className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] leading-5 font-medium",
                banned
                    ? "bg-[#ef4444]/14 text-[#ef4444]"
                    : "bg-[#14532d]/40 text-[#4ade80]",
                className
            )}
        >
            <span
                aria-hidden="true"
                className={cn(
                    "size-1.5 rounded-full",
                    banned ? "bg-[#ef4444]" : "bg-[#4ade80]"
                )}
            />
            {banned ? "Banned" : "Active"}
        </span>
    )
}
