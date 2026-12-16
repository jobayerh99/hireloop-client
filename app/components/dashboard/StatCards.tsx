import type { ReactNode } from "react"

import { browseSurface } from "@/lib/styles"
import { cn } from "@/lib/utils"

export type StatCard = {
    label: string
    value: ReactNode
}

type StatCardsProps = {
    stats: StatCard[]
    className?: string
}

/** Shared summary grid for dashboard pages. */
export function StatCards({ stats, className }: StatCardsProps) {
    return (
        <dl className={cn("grid grid-cols-2 gap-4 xl:grid-cols-4 xl:gap-6", className)}>
            {stats.map(({ label, value }) => (
                <div
                    key={label}
                    className={cn(
                        "flex min-h-[86px] flex-col justify-center px-5 py-3.5 sm:px-6",
                        browseSurface
                    )}
                >
                    <dt className="text-[13px] leading-5 text-[#a0a0ab]">
                        {label}
                    </dt>
                    <dd className="mt-2 text-[26px] leading-8 font-semibold text-[#ededef]">
                        {value}
                    </dd>
                </div>
            ))}
        </dl>
    )
}
