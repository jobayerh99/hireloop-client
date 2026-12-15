"use client"

import { useMemo, useState } from "react"
import { Download, Search } from "lucide-react"

import { Input } from "@/components/ui/input"

import { browseSurface } from "@/lib/styles"
import type { JobApplication } from "@/lib/types/application"
import { cn } from "@/lib/utils"

import { ApplicationStats } from "./ApplicationStats"
import { ApplicationsPagination } from "./ApplicationsPagination"
import { ApplicationsTable } from "./ApplicationsTable"

type ApplicationsTab = "active" | "archived"

type ApplicationsViewProps = {
    applications: JobApplication[]
    now: number
}

const PAGE_SIZE = 5

const tabs: { id: ApplicationsTab; label: string }[] = [
    { id: "active", label: "Active" },
    { id: "archived", label: "Archived" },
]

export function ApplicationsView({
    applications,
    now,
}: ApplicationsViewProps) {
    const [tab, setTab] = useState<ApplicationsTab>("active")
    const [query, setQuery] = useState("")
    const [page, setPage] = useState(1)

    const filtered = useMemo(() => {
        const search = query.trim().toLowerCase()

        return applications.filter((application) => {
            if (tab === "active" && application.archived) return false
            if (tab === "archived" && !application.archived) return false

            if (!search) return true

            return [
                application.jobTitle,
                application.companyName,
                application.category,
            ].some((value) => value.toLowerCase().includes(search))
        })
    }, [applications, tab, query])

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
    const currentPage = Math.min(page, totalPages)
    const visibleApplications = filtered.slice(
        (currentPage - 1) * PAGE_SIZE,
        currentPage * PAGE_SIZE
    )

    const emptyMessage = query.trim()
        ? "No applications match your search. Try a different keyword."
        : tab === "archived"
          ? "Applications you archive will show up here."
          : "Applications you submit will show up here."

    return (
        <div className="mx-auto w-full max-w-[1184px] space-y-6 px-4 py-6 sm:px-8">
            <header className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
                <div>
                    <h1 className="text-[22px] leading-7 font-semibold text-[#ededef]">
                        My Applications
                    </h1>
                    <p className="mt-1 text-[13px] leading-5 text-[#a0a0ab]">
                        Track your job applications and interview progress in
                        real-time.
                    </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                    <div className="relative w-full sm:w-[220px] xl:w-[240px]">
                        <Search
                            className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-[#828997]"
                            aria-hidden="true"
                        />
                        <Input
                            type="search"
                            value={query}
                            onChange={(event) => {
                                setQuery(event.target.value)
                                setPage(1)
                            }}
                            placeholder="Search applications..."
                            aria-label="Search applications"
                            className="h-9 rounded-lg border-white/10 bg-[#0c0c0f] pl-9 text-[13px] text-white placeholder:text-[#828997] focus-visible:border-white/20 dark:bg-[#0c0c0f]"
                        />
                    </div>

                    <div
                        role="group"
                        aria-label="Application status filter"
                        className="inline-flex h-[42px] shrink-0 items-center gap-1 rounded-xl border border-white/[0.07] bg-[#1a1a1f] p-1"
                    >
                        {tabs.map((item) => {
                            const isActive = tab === item.id

                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    aria-pressed={isActive}
                                    onClick={() => {
                                        setTab(item.id)
                                        setPage(1)
                                    }}
                                    className={cn(
                                        "h-8 cursor-pointer rounded-lg px-4 text-[13px] leading-5 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-brand/60",
                                        isActive
                                            ? "bg-white/10 text-[#ededef]"
                                            : "text-[#a0a0ab] hover:text-white"
                                    )}
                                >
                                    {item.label}
                                </button>
                            )
                        })}
                    </div>

                    <button
                        type="button"
                        className="inline-flex h-[42px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#fafafa] px-4 text-[13px] leading-5 font-medium text-[#0b0b0c] transition-colors hover:bg-white"
                    >
                        <Download className="size-3.5" aria-hidden="true" />
                        Export PDF
                    </button>
                </div>
            </header>

            <ApplicationStats applications={applications} />

            <section
                aria-label="Applications list"
                className={cn("overflow-hidden", browseSurface)}
            >
                <ApplicationsTable
                    applications={visibleApplications}
                    now={now}
                    emptyMessage={emptyMessage}
                />

                <ApplicationsPagination
                    page={currentPage}
                    pageSize={PAGE_SIZE}
                    total={filtered.length}
                    onPageChange={setPage}
                />
            </section>
        </div>
    )
}
