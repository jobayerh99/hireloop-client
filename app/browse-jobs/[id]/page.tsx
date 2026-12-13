import { Suspense, cache } from "react"
import { connection } from "next/server"
import Link from "next/link"
import { Briefcase } from "lucide-react"
import type { Metadata } from "next"

import { CompanyOverview } from "@/app/components/browse-jobs/CompanyOverview"
import { JobContentSections } from "@/app/components/browse-jobs/JobContentSections"
import { JobDetailHeader } from "@/app/components/browse-jobs/JobDetailHeader"
import { JobInfoGrid } from "@/app/components/browse-jobs/JobInfoGrid"

import { getJobById } from "@/lib/api/jobs"
import { browseSurface } from "@/lib/styles"
import type { ManagedJob } from "@/lib/types/job"
import { cn } from "@/lib/utils"

type JobDetailPageProps = {
    params: Promise<{ id: string }>
}

const loadJob = cache(getJobById)

export async function generateMetadata({
    params,
}: JobDetailPageProps): Promise<Metadata> {
    const { id } = await params

    let job: ManagedJob | null = null

    try {
        job = await loadJob(id)
    } catch {
        return {}
    }

    if (!job) return { title: "Job not found | HireLoop" }

    return {
        title: `${job.title} at ${job.company} | HireLoop`,
        description: job.responsibilities,
    }
}

function JobDetailsSkeleton() {
    return (
        <div className="space-y-6">
            <div className={cn("h-[168px] animate-pulse", browseSurface)} />

            <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_397px]">
                <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                        {Array.from({ length: 4 }).map((_, index) => (
                            <div
                                key={index}
                                className={cn(
                                    "h-[112px] animate-pulse",
                                    browseSurface
                                )}
                            />
                        ))}
                    </div>
                    <div
                        className={cn("h-[480px] animate-pulse", browseSurface)}
                    />
                </div>

                <div className={cn("h-[420px] animate-pulse", browseSurface)} />
            </div>
        </div>
    )
}

function JobNotFound() {
    return (
        <div
            className={cn(
                "flex flex-col items-center justify-center px-6 py-24 text-center",
                browseSurface
            )}
        >
            <div className="flex size-12 items-center justify-center rounded-xl bg-[#222228] text-[#c3c0ff]">
                <Briefcase className="size-6" aria-hidden="true" />
            </div>
            <h1 className="mt-4 text-xl font-semibold text-white">
                Job not found
            </h1>
            <p className="mt-2 max-w-sm text-sm text-[#a0a0ab]">
                This job may have been removed, or the link is incorrect.
            </p>
            <Link
                href="/browse-jobs"
                className="mt-6 inline-flex h-10 items-center rounded-xl bg-brand px-4 text-sm font-medium text-white transition-colors hover:bg-brand-hover"
            >
                Browse all jobs
            </Link>
        </div>
    )
}

async function JobDetails({ params }: JobDetailPageProps) {
    const { id } = await params
    await connection()

    let job: ManagedJob | null = null

    try {
        job = await loadJob(id)
    } catch (error) {
        console.error("Failed to load job:", error)
    }

    if (!job) return <JobNotFound />

    return (
        <div className="space-y-6">
            <JobDetailHeader job={job} />

            <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_397px]">
                <div className="space-y-6">
                    <JobInfoGrid job={job} />
                    <JobContentSections job={job} />
                </div>

                <CompanyOverview job={job} />
            </div>
        </div>
    )
}

export default function JobDetailPage({ params }: JobDetailPageProps) {
    return (
        <main className="flex-1 bg-page">
            <div className="mx-auto w-full max-w-[1440px] px-4 pt-2 pb-16 sm:px-6 lg:px-20">
                <Suspense fallback={<JobDetailsSkeleton />}>
                    <JobDetails params={params} />
                </Suspense>
            </div>
        </main>
    )
}
