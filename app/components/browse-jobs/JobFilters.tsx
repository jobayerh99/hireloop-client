
"use client"

import { Check } from "lucide-react"
import { browseSurface } from "@/lib/styles"
import type { JobFilterGroup } from "@/lib/types/job"
import { cn } from "@/lib/utils"
import React from "react"
import { useRouter, useSearchParams } from "next/navigation"

type JobFiltersProps = {
    groups: JobFilterGroup[]
    className?: string
}

export function JobFilters({ groups, className }: JobFiltersProps) {

    const router = useRouter()
    const searchParams = useSearchParams()

    // Keep selections derived from the URL, avoiding state synchronization in an effect.
    const selectedFilters: Record<string, string | string[]> = {}
    groups.forEach((group) => {
        const values = searchParams.getAll(group.id)

        if (values.length > 0) {
            selectedFilters[group.id] =
                group.selection === "single" ? values[0] : values
        }
    })

    const pushParams = (params: URLSearchParams) => {
        const queryString = params.toString()

        router.push(
            queryString ? `/browse-jobs?${queryString}` : "/browse-jobs",
            { scroll: false }
        )
    }

    const handleCheckBoxChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const { name, value, type, checked } = e.target

        const params = new URLSearchParams(searchParams.toString())

        if (type === "radio") {
            params.set(name, value)
        } else {
            const existingValues = params.getAll(name)

            params.delete(name)

            const updatedValues = checked
                ? [...existingValues, value]
                : existingValues.filter((item) => item !== value)

            updatedValues.forEach((item) => {
                params.append(name, item)
            })
        }

        pushParams(params)
    }

    const handleClearGroup = (groupId: string) => {
        const params = new URLSearchParams(searchParams.toString())
        params.delete(groupId)
        pushParams(params)
    }

    const handleClearAll = () => {
        const params = new URLSearchParams(searchParams.toString())
        groups.forEach((group) => params.delete(group.id))
        pushParams(params)
    }

    const hasActiveFilters = Object.keys(selectedFilters).length > 0

    return (
        <aside
            aria-label="Job filters"
            className={cn(
                "h-fit p-6 lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto",
                browseSurface,
                className
            )}
        >
            <div className="flex items-center justify-between gap-2">
                <h2 className="text-[22px] leading-7 font-semibold text-[#ededef]">
                    Filters
                </h2>
                {hasActiveFilters && (
                    <button
                        type="button"
                        onClick={handleClearAll}
                        className="cursor-pointer text-xs font-medium text-[#c3c0ff] transition-colors hover:text-white"
                    >
                        Clear all
                    </button>
                )}
            </div>

            <div className="mt-6 space-y-6">
                {groups.map((group) => (
                    <section
                        key={group.id}
                        aria-labelledby={`filter-${group.id}`}
                    >
                        <h3
                            id={`filter-${group.id}`}
                            className="mb-4 text-base font-semibold text-[#ededef]"
                        >
                            {group.title}
                        </h3>

                        <div className="space-y-2.5">
                            {group.options.map((option) => {
                                const isSelected =
                                    group.selection === "single"
                                        ? selectedFilters[group.id] === option.value
                                        : (
                                              (selectedFilters[group.id] as string[]) || []
                                          ).includes(option.value)

                                return (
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
                                            checked={isSelected}
                                            onChange={handleCheckBoxChange}
                                            onClick={() => {
                                                if (
                                                    group.selection === "single" &&
                                                    isSelected
                                                ) {
                                                    handleClearGroup(group.id)
                                                }
                                            }}
                                            className="peer sr-only"
                                        />

                                    <span
                                        className="flex size-5 shrink-0 items-center justify-center rounded border border-white/10 bg-[#1a1a1f] text-transparent transition-colors peer-checked:border-white peer-checked:bg-white peer-checked:text-[#141418] peer-focus-visible:ring-2 peer-focus-visible:ring-brand/60 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-[#141418]"
                                        aria-hidden="true"
                                    >
                                        <Check
                                            className="size-3.5"
                                            strokeWidth={3}
                                        />
                                    </span>

                                    <span className="flex-1 transition-colors group-hover:text-white">
                                        {option.label}
                                    </span>

                                        <span className="text-xs text-[#6e6e78]">
                                            {option.count.toLocaleString()}
                                        </span>
                                    </label>
                                )
                            })}
                        </div>
                    </section>
                ))}
            </div>
        </aside>
    )
}
