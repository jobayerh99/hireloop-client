import type { JobApplication } from "@/lib/types/application"

import { ApplicationStatCards } from "./ApplicationStatCards"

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

    return (
        <ApplicationStatCards
            stats={[
                { label: "Total Applied", value: total },
                { label: "Shortlisted", value: shortlisted },
                { label: "Interviews", value: interviews },
                { label: "Success Rate", value: `${successRate}%` },
            ]}
        />
    )
}
