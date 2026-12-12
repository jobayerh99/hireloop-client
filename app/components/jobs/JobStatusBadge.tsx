import { cn } from "@/lib/utils"
import type { JobStatus } from "@/lib/types/job"

const statusStyles: Record<JobStatus, { container: string; dot: string }> = {
    Active: {
        container: "bg-[#14532d]/40 text-[#4ade80]",
        dot: "bg-[#4ade80]",
    },
    Expired: {
        container: "bg-[#1f1f1f] text-[#a0a0ab]",
        dot: "bg-[#5a5a60]",
    },
}

type JobStatusBadgeProps = {
    status: JobStatus
    className?: string
}

export function JobStatusBadge({ status, className }: JobStatusBadgeProps) {
    const styles = statusStyles[status] ?? statusStyles.Expired

    return (
        <span
            className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] leading-5 font-medium",
                styles.container,
                className
            )}
        >
            <span
                className={cn("size-1.5 rounded-full", styles.dot)}
                aria-hidden="true"
            />
            {status}
        </span>
    )
}
