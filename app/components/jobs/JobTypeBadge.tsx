import { cn } from "@/lib/utils"

type JobTypeBadgeProps = {
    type: string
    className?: string
}

export function JobTypeBadge({ type, className }: JobTypeBadgeProps) {
    return (
        <span
            className={cn(
                "inline-flex items-center rounded-full border border-[#232327] bg-[#1f1f1f] px-3 py-1 text-[11px] leading-5 font-medium text-[#d4d4d8]",
                className
            )}
        >
            {type}
        </span>
    )
}
