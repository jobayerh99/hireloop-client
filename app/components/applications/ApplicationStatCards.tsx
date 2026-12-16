import { StatCards, type StatCard } from "@/app/components/dashboard/StatCards"

export type ApplicationStat = StatCard

type ApplicationStatCardsProps = {
    stats: ApplicationStat[]
    className?: string
}

/** Summary grid shared by the seeker and recruiter application views. */
export function ApplicationStatCards({
    stats,
    className,
}: ApplicationStatCardsProps) {
    return <StatCards stats={stats} className={className} />
}
