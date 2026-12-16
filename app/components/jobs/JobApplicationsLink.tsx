import Link from "next/link"
import { Users } from "lucide-react"

import { cn } from "@/lib/utils"

type JobApplicationsLinkProps = {
    jobId: string
    count?: number
    className?: string
}

/** Links a job row to its recruiter applications page. */
export function JobApplicationsLink({
    jobId,
    count,
    className,
}: JobApplicationsLinkProps) {
    return (
        <Link
            href={`/dashboard/recruiter/jobs/${jobId}/applications`}
            className={cn(
                "group inline-flex flex-col rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-brand/60",
                className
            )}
        >
            <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#c3c0ff] transition-colors group-hover:text-white">
                <Users className="size-4 shrink-0" aria-hidden="true" />
                View applications
            </span>

            {typeof count === "number" && (
                <span className="text-[11px] leading-5 font-medium text-[#a0a0ab]">
                    {count} {count === 1 ? "candidate" : "candidates"}
                </span>
            )}
        </Link>
    )
}
