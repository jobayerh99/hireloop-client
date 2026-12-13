import {
    Briefcase,
    MapPin,
    Tag,
    Wallet,
    type LucideIcon,
} from "lucide-react"

import {
    formatCompensation,
    formatLocation,
} from "@/lib/jobs/format"
import { browseSurface } from "@/lib/styles"
import type { ManagedJob } from "@/lib/types/job"

type JobInfoGridProps = {
    job: ManagedJob
}

type InfoItem = {
    icon: LucideIcon
    label: string
    value: string
}

export function JobInfoGrid({ job }: JobInfoGridProps) {
    const items: InfoItem[] = [
        {
            icon: Wallet,
            label: "Salary range",
            value: formatCompensation(
                job.minSalary,
                job.maxSalary,
                job.salaryFrequency
            ),
        },
        {
            icon: MapPin,
            label: "Location",
            value: formatLocation(job.isRemote, job.location),
        },
        { icon: Briefcase, label: "Job type", value: job.type },
        { icon: Tag, label: "Category", value: job.category },
    ]

    return (
        <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {items.map(({ icon: Icon, label, value }) => (
                <div
                    key={label}
                    className={`${browseSurface} flex min-h-[112px] flex-col p-5 sm:p-6`}
                >
                    <Icon className="size-5 text-[#c4c7c8]" aria-hidden="true" />
                    <dt className="mt-3 text-[11px] font-medium tracking-[0.08em] text-[#a0a0ab] uppercase sm:text-[13px] sm:tracking-normal">
                        {label}
                    </dt>
                    <dd className="mt-1 line-clamp-2 text-sm font-semibold text-[#ededef] sm:text-base">
                        {value}
                    </dd>
                </div>
            ))}
        </dl>
    )
}
