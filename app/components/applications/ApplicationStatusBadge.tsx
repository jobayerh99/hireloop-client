import type { ApplicationStatus } from "@/lib/types/application"
import { cn } from "@/lib/utils"

const statusStyles: Record<ApplicationStatus, string> = {
    Applied: "border-white/10 bg-[#a1a4aa]/14 text-[#a0a0ab]",
    Review: "border-[#f59e0b]/20 bg-[#f59e0b]/14 text-[#f59e0b]",
    Shortlisted: "border-[#60a5fa]/20 bg-[#60a5fa]/14 text-[#60a5fa]",
    Interview: "border-[#c3c0ff]/20 bg-[#c3c0ff]/14 text-[#c3c0ff]",
    Offered: "border-[#22c55e]/20 bg-[#22c55e]/14 text-[#22c55e]",
    Rejected: "border-[#ef4444]/20 bg-[#ef4444]/14 text-[#ef4444]",
}

type ApplicationStatusBadgeProps = {
    status: ApplicationStatus
    className?: string
}

export function ApplicationStatusBadge({
    status,
    className,
}: ApplicationStatusBadgeProps) {
    return (
        <span
            className={cn(
                "inline-flex h-[22px] items-center rounded-md border px-[11px] text-[12px] leading-4 font-medium",
                statusStyles[status],
                className
            )}
        >
            {status}
        </span>
    )
}
