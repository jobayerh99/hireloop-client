import { Suspense, cache } from "react"
import { connection } from "next/server"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import Link from "next/link"
import { Briefcase } from "lucide-react"
import type { Metadata } from "next"

import { RecruiterApplicationsView } from "@/app/components/applications/RecruiterApplicationsView"
import { getApplications } from "@/lib/actions/applications"
import { getJobById } from "@/lib/api/jobs"
import { auth } from "@/lib/auth"
import { browseSurface, pageContainer } from "@/lib/styles"
import { cn } from "@/lib/utils"

// The shared sidebar reads `usePathname()`, which cannot resolve while
// prerendering an unknown dynamic param. Let this route block instead.
export const instant = false

type JobApplicationsPageProps = {
    params: Promise<{ id: string }>
}

const loadJob = cache(getJobById)

export async function generateMetadata({
    params,
}: JobApplicationsPageProps): Promise<Metadata> {
    const { id } = await params
    const job = await loadJob(id).catch(() => null)

    return {
        title: job
            ? `Applications for ${job.title} | HireLoop`
            : "Job Applications | HireLoop",
    }
}

function ApplicationsSkeleton() {
    return (
        <div className={cn(pageContainer, "space-y-6")}>
            <div className="space-y-2">
                <div className="h-4 w-48 animate-pulse rounded bg-white/5" />
                <div className="h-9 w-64 animate-pulse rounded bg-white/5" />
                <div className="h-4 w-96 max-w-full animate-pulse rounded bg-white/5" />
            </div>

            <div className="grid grid-cols-2 gap-4 xl:grid-cols-4 xl:gap-6">
                {Array.from({ length: 4 }).map((_, index) => (
                    <div
                        key={index}
                        className={cn(
                            "h-[86px] animate-pulse",
                            browseSurface
                        )}
                    />
                ))}
            </div>

            <div className={cn("h-[430px] animate-pulse", browseSurface)} />
        </div>
    )
}

function JobApplicationsNotFound() {
    return (
        <div className={pageContainer}>
            <div
                className={cn(
                    "flex flex-col items-center justify-center px-6 py-20 text-center",
                    browseSurface
                )}
            >
                <div className="flex size-12 items-center justify-center rounded-xl bg-[#232327] text-[#c3c0ff]">
                    <Briefcase className="size-6" aria-hidden="true" />
                </div>
                <h1 className="mt-4 text-xl font-semibold text-white">
                    Job not found
                </h1>
                <p className="mt-2 max-w-sm text-sm text-[#a0a0ab]">
                    This job may have been removed, or you do not have access to
                    its applications.
                </p>
                <Link
                    href="/dashboard/recruiter/jobs"
                    className="mt-6 inline-flex h-10 items-center rounded-xl bg-brand px-4 text-sm font-medium text-white transition-colors hover:bg-brand-hover"
                >
                    Back to jobs
                </Link>
            </div>
        </div>
    )
}

async function ApplicationsContent({ params }: JobApplicationsPageProps) {
    const { id } = await params
    await connection()

    const session = await auth.api.getSession({ headers: await headers() })

    if (!session?.user) {
        redirect("/sign-in")
    }

    const job = await loadJob(id).catch((error) => {
        console.error("Failed to load job:", error)
        return null
    })

    if (!job || job.recruiterId !== session.user.id) {
        return <JobApplicationsNotFound />
    }

    const applications = await getApplications(
        `jobId=${encodeURIComponent(id)}`
    ).catch((error) => {
        console.error("Failed to load applications:", error)
        return []
    })

    const now = new Date()

    return (
        <RecruiterApplicationsView
            key={job._id}
            job={job}
            applications={applications}
            now={now.getTime()}
        />
    )
}

export default function JobApplicationsPage({
    params,
}: JobApplicationsPageProps) {
    return (
        <main className="flex-1">
            <Suspense fallback={<ApplicationsSkeleton />}>
                <ApplicationsContent params={params} />
            </Suspense>
        </main>
    )
}
