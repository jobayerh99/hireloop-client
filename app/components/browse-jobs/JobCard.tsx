'use client'
import { Bookmark, Briefcase, MapPin, Wallet } from "lucide-react"
import { browseSurface } from "@/lib/styles"
import { formatCompensation, formatLocation } from "@/lib/jobs/format"
import type { ManagedJob } from "@/lib/types/job"
import { cn } from "@/lib/utils"

import { JobTag } from "./JobTag"
import { useRouter } from "next/navigation"

type JobCardProps = {
    job: ManagedJob
}

function getCompanyInitials(company: string) {
    const initials = company
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((word) => word[0]?.toUpperCase() ?? "")
        .join("")

    return initials || "HL"
}



export function JobCard({ job }: JobCardProps) {

    const router = useRouter()

    const handleViewJobDetails = (jobId: string) => {
        router.push(`/browse-jobs/${jobId}`)
    }

    return (
        <article
            className={cn(
                "flex gap-4 p-5 transition-colors hover:border-white/15 sm:gap-5 sm:p-6",
                browseSurface
            )}
            onClick={() => handleViewJobDetails(job._id)}
        >
            <div className="flex size-12 shrink-0 items-center justify-center rounded-lg border border-white/[0.07] bg-[#222228] text-sm font-semibold text-[#c3c0ff] sm:size-16 sm:text-lg">
                {getCompanyInitials(job.company)}
            </div>

            <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                        <h3 className="line-clamp-2 text-lg leading-7 font-semibold text-[#ededef] sm:text-[22px]">
                            {job.title}
                        </h3>
                        <p className="mt-1 truncate text-[13px] font-semibold text-[#6e6e78] sm:text-base">
                            {job.company} •{" "}
                            {formatLocation(job.isRemote, job.location)}
                        </p>
                    </div>

                    <button
                        type="button"
                        aria-label={`Save ${job.title}`}
                        className="-mt-1 inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#8e9192] transition-colors hover:bg-white/5 hover:text-white"
                    >
                        <Bookmark className="size-[18px]" aria-hidden="true" />
                    </button>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-3 sm:mt-6">
                    <JobTag icon={Wallet}>
                        {formatCompensation(
                            job.minSalary,
                            job.maxSalary,
                            job.salaryFrequency
                        )}
                    </JobTag>

                    <JobTag icon={Briefcase}>{job.type}</JobTag>

                    <JobTag
                        icon={MapPin}
                        tone={job.isRemote ? "success" : "default"}
                    >
                        {job.isRemote ? "Remote" : "On-site"}
                    </JobTag>
                </div>
            </div>
        </article>
    )
}
