import { Globe } from "lucide-react"

import { formatDeadline, getCompanyInitials } from "@/lib/jobs/format"
import { browseSurface } from "@/lib/styles"
import type { ManagedJob } from "@/lib/types/job"

type CompanyOverviewProps = {
    job: ManagedJob
}

export function CompanyOverview({ job }: CompanyOverviewProps) {
    const details = [
        { label: "Work setup", value: job.isRemote ? "Remote" : "On-site" },
        { label: "Industry", value: job.category },
        {
            label: "Posted",
            value: job.postedLabel.replace(/^posted\s+/i, ""),
        },
        { label: "Deadline", value: formatDeadline(job.deadline) },
    ]

    return (
        <aside className={`${browseSurface} h-fit p-6`}>
            <h2 className="text-[20px] font-semibold text-[#ededef] sm:text-[22px]">
                Company Overview
            </h2>

            <div className="relative mt-6 flex h-[180px] items-center justify-center overflow-hidden rounded-xl border border-white/[0.07] bg-gradient-to-br from-[#5c53fe]/30 via-[#1a1a1f] to-[#22c55e]/15 sm:h-[204px]">
                <span
                    className="text-4xl font-semibold tracking-wide text-white/80"
                    aria-hidden="true"
                >
                    {getCompanyInitials(job.company)}
                </span>
                <span className="absolute bottom-4 left-5 text-sm font-semibold text-white/90">
                    {job.company}
                </span>
            </div>

            <dl className="mt-2">
                {details.map(({ label, value }) => (
                    <div
                        key={label}
                        className="flex items-start justify-between gap-4 border-t border-white/[0.07] py-3.5 first:border-t-0"
                    >
                        <dt className="text-[11px] font-medium tracking-[0.08em] text-[#a0a0ab] uppercase sm:text-[13px] sm:tracking-normal">
                            {label}
                        </dt>
                        <dd className="text-right text-sm text-[#ededef] sm:text-base">
                            {value}
                        </dd>
                    </div>
                ))}
            </dl>

            <button
                type="button"
                className="mt-5 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] border border-white/10 bg-white/[0.04] text-sm font-medium text-[#ededef] transition-colors hover:bg-white/[0.08]"
            >
                <Globe className="size-4" aria-hidden="true" />
                Visit Website
            </button>
        </aside>
    )
}
