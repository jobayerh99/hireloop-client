import { Check } from "lucide-react"

import { browseSurface } from "@/lib/styles"
import type { JobFilterGroup } from "@/lib/types/job"
import { cn } from "@/lib/utils"

type JobFiltersProps = {
    groups: JobFilterGroup[]
    className?: string
}

export function JobFilters({ groups, className }: JobFiltersProps) {
    return (
        <aside
            aria-label="Job filters"
            className={cn(
                "h-fit p-6 lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto",
                browseSurface,
                className
            )}
        >
            <h2 className="text-[22px] leading-7 font-semibold text-[#ededef]">
                Filters
            </h2>

            <div className="mt-6 space-y-6">
                {groups.map((group) => (
                    <section key={group.id} aria-labelledby={`filter-${group.id}`}>
                        <h3
                            id={`filter-${group.id}`}
                            className="mb-4 text-base font-semibold text-[#ededef]"
                        >
                            {group.title}
                        </h3>

                        <div className="space-y-2.5">
                            {group.options.map((option) => (
                                <label
                                    key={option.value}
                                    className="group flex cursor-pointer items-center gap-3 text-[13px] text-[#a0a0ab]"
                                >
                                    <input
                                        type={
                                            group.selection === "single"
                                                ? "radio"
                                                : "checkbox"
                                        }
                                        name={group.id}
                                        value={option.value}
                                        className="peer sr-only"
                                    />
                                    <span
                                        className="flex size-5 shrink-0 items-center justify-center rounded border border-white/10 bg-[#1a1a1f] text-transparent transition-colors peer-checked:border-white peer-checked:bg-white peer-checked:text-[#141418] peer-focus-visible:ring-2 peer-focus-visible:ring-brand/60 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-[#141418]"
                                        aria-hidden="true"
                                    >
                                        <Check className="size-3.5" strokeWidth={3} />
                                    </span>
                                    <span className="flex-1 transition-colors group-hover:text-white">
                                        {option.label}
                                    </span>
                                    <span className="text-xs text-[#6e6e78]">
                                        {option.count.toLocaleString()}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </section>
                ))}
            </div>
        </aside>
    )
}
