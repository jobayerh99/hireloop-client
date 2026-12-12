import type { ReactNode } from "react"
import type { LucideIcon } from "lucide-react"

import { browseChip } from "@/lib/styles"
import { cn } from "@/lib/utils"

type JobTagProps = {
    icon: LucideIcon
    children: ReactNode
    tone?: "default" | "success"
}

const toneStyles = {
    default: cn(browseChip, "text-[#ededef]"),
    success: "border-[#22c55e]/30 bg-[#22c55e]/10 text-[#22c55e]",
}

export function JobTag({ icon: Icon, children, tone = "default" }: JobTagProps) {
    return (
        <span
            className={cn(
                "inline-flex h-[30px] items-center gap-2 rounded border px-3 text-[13px] font-medium",
                toneStyles[tone]
            )}
        >
            <Icon className="size-3.5 shrink-0" aria-hidden="true" />
            {children}
        </span>
    )
}
