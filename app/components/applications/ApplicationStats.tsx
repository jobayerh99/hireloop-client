import { browseSurface } from "@/lib/styles"
import type { JobApplication } from "@/lib/types/application"
import { cn } from "@/lib/utils"

type ApplicationStatsProps = {
    applications: JobApplication[]
}

export function ApplicationStats({ applications }: ApplicationStatsProps) {
    const total = applications.length
    const shortlisted = applications.filter(
        (application) => application.status === "Shortlisted"
    ).length
    const interviews = applications.filter(
        (application) => application.status === "Interview"
    ).length
    const successRate = total ? Math.round((interviews / total) * 100) : 0

    const stats = [
        { label: "Total Applied", value: total },
        { label: "Shortlisted", value: shortlisted },
        { label: "Interviews", value: interviews },
        { label: "Success Rate", value: `${successRate}%` },
    ]

    return (
        <dl className="grid grid-cols-2 gap-4 xl:grid-cols-4 xl:gap-6">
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
