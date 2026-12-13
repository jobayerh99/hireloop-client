import { Suspense } from "react"
import { connection } from "next/server"
import { Briefcase } from "lucide-react"

import { JobCard } from "@/app/components/browse-jobs/JobCard"
import { JobFilters } from "@/app/components/browse-jobs/JobFilters"
import { JobSearchBar } from "@/app/components/browse-jobs/JobSearchBar"
import { JobsPagination } from "@/app/components/browse-jobs/JobsPagination"
import { JobsToolbar } from "@/app/components/browse-jobs/JobsToolbar"

import { getJobs } from "@/lib/api/jobs"
import { buildJobFilterGroups } from "@/lib/jobs/filters"
import { browseSurface } from "@/lib/styles"
import type { ManagedJob } from "@/lib/types/job"
import { cn } from "@/lib/utils"

const JOBS_PER_PAGE = 6

function EmptyJobs() {
    return (
        <div
            className={cn(
                "flex flex-col items-center justify-center px-6 py-16 text-center",
                browseSurface
            )}
        >
            <div className="flex size-12 items-center justify-center rounded-xl bg-[#222228] text-[#c3c0ff]">
                <Briefcase className="size-6" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-base font-medium text-white">
                No jobs found
            </h3>
            <p className="mt-1 max-w-sm text-sm text-[#a0a0ab]">
                Try a different search term or adjust the filters.
            </p>
        </div>
    )
}

function JobsSectionFallback() {
    return (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[296px_minmax(0,1fr)]">
            <div className={cn("h-[420px] animate-pulse", browseSurface)} />
            <div className="space-y-3">
                <div className="h-7 w-56 animate-pulse rounded-md bg-white/5" />
                {Array.from({ length: 3 }).map((_, index) => (
                    <div
                        key={index}
                        className={cn("h-[140px] animate-pulse", browseSurface)}
                    />
                ))}
            </div>
        </div>
    )
}

type BrowseJobsSearchParams = {
    [key: string]: string | string[] | undefined
}

function buildJobsQueryString(searchParams: BrowseJobsSearchParams): string {
    const params = new URLSearchParams()

    for (const [key, value] of Object.entries(searchParams)) {
        if (key === "isRemote") {
            const values = (Array.isArray(value) ? value : [value]).filter(
                (v): v is string => v === "true" || v === "false"
            )
            // Selecting both Remote and On-site means no restriction; only filter when one is selected.
            if (values.length === 1) {
                params.set("isRemote", values[0])
            }
            continue
        }

        if (Array.isArray(value)) {
            value.forEach((item) => {
                if (item.trim()) params.append(key, item.trim())
            })
        } else if (typeof value === "string" && value.trim()) {
            params.set(key, value.trim())
        }
    }

    return params.toString()
}

function SearchBarFallback() {
    return (
        <div
            className={cn(
                "h-[98px] animate-pulse p-5 sm:h-[106px] sm:p-6",
                browseSurface
            )}
        />
    )
}

async function JobsSection({
    searchParams,
}: {
    searchParams: Promise<BrowseJobsSearchParams>
}) {
    await connection()

    const resolvedSearchParams = await searchParams
    const query = buildJobsQueryString(resolvedSearchParams)

    let jobs: ManagedJob[] = []
    let allJobs: ManagedJob[] | null = null

    try {
        ;[jobs, allJobs] = await Promise.all([
            getJobs(query),
            query ? getJobs().catch(() => null) : Promise.resolve(null),
        ])
    } catch (error) {
        console.error("Failed to load jobs:", error)
    }

    const filterGroups = buildJobFilterGroups(allJobs ?? jobs)
    const totalPages = Math.ceil(jobs.length / JOBS_PER_PAGE)
    const visibleJobs = jobs.slice(0, JOBS_PER_PAGE)

    return (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[296px_minmax(0,1fr)]">
            <JobFilters groups={filterGroups} />

            <section aria-labelledby="job-results-heading">
                <JobsToolbar id="job-results-heading" count={jobs.length} />

                {visibleJobs.length === 0 ? (
                    <div className="mt-6">
                        <EmptyJobs />
                    </div>
                ) : (
                    <div className="mt-6 space-y-3">
                        {visibleJobs.map((job) => (
                            <JobCard key={job._id} job={job} />
                        ))}
                    </div>
                )}

                <JobsPagination totalPages={totalPages} />
            </section>
        </div>
    )
}

export default function BrowseJobsPage({
    searchParams,
}: {
    searchParams: Promise<BrowseJobsSearchParams>
}) {
    return (
        <main className="flex-1 bg-page">
            <h1 className="sr-only">Browse Jobs</h1>

            <div className="mx-auto w-full max-w-[1440px] px-4 pt-2 pb-16 sm:px-6 lg:px-20">
                <Suspense fallback={<SearchBarFallback />}>
                    <JobSearchBar />
                </Suspense>

                <Suspense fallback={<JobsSectionFallback />}>
                    <JobsSection searchParams={searchParams} />
                </Suspense>
            </div>
        </main>
    )
}
