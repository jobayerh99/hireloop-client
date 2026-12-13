import { CalendarDays, Check } from "lucide-react"
import type { ReactNode } from "react"

import {
    formatDeadline,
    getRequirementTags,
    splitIntoBullets,
} from "@/lib/jobs/format"
import { browseChip, browseSurface } from "@/lib/styles"
import type { ManagedJob } from "@/lib/types/job"
import { cn } from "@/lib/utils"

import { JobTag } from "./JobTag"

type JobContentSectionsProps = {
    job: ManagedJob
}

function ContentSection({
    title,
    children,
}: {
    title: string
    children: ReactNode
}) {
    return (
        <section className="border-t border-white/[0.07] pt-6 first:border-t-0 first:pt-0">
            <h2 className="text-[20px] leading-7 font-semibold text-[#ededef] sm:text-[22px]">
                {title}
            </h2>
            {children}
        </section>
    )
}

function BulletList({ items }: { items: string[] }) {
    return (
        <ul className="mt-4 space-y-3">
            {items.map((item) => (
                <li
                    key={item}
                    className="flex gap-3 text-[13px] leading-6 text-[#a0a0ab] sm:text-sm"
                >
                    <span
                        className="mt-2.5 size-1.5 shrink-0 rounded-full bg-white"
                        aria-hidden="true"
                    />
                    <span>{item}</span>
                </li>
            ))}
        </ul>
    )
}

export function JobContentSections({ job }: JobContentSectionsProps) {
    const summary = `${job.company} is hiring a ${job.title} for their ${job.category} team. ${
        job.isRemote
            ? `This ${job.type.toLowerCase()} role can be done remotely.`
            : `This ${job.type.toLowerCase()} position is based in ${job.location}.`
    }`
    const responsibilities = splitIntoBullets(job.responsibilities)
    const requirementTags = getRequirementTags(job.requirements)

    return (
        <div className={cn("space-y-6 p-6 sm:p-8", browseSurface)}>
            <ContentSection title="Job Description">
                <p className="mt-4 text-[13px] leading-6 text-[#a0a0ab] sm:text-sm">
                    {summary}
                </p>
            </ContentSection>

            {responsibilities.length > 0 && (
                <ContentSection title="Responsibilities">
                    <BulletList items={responsibilities} />
                </ContentSection>
            )}

            {requirementTags.length > 0 && (
                <ContentSection title="Requirements">
                    <ul className="mt-4 flex flex-wrap gap-2">
                        {requirementTags.map((tag) => (
                            <li
                                key={tag}
                                className={cn(
                                    browseChip,
                                    "inline-flex min-h-9 items-center gap-2 rounded-lg px-3 py-1.5 text-[13px] font-medium text-[#ededef]"
                                )}
                            >
                                <Check
                                    className="size-3.5 shrink-0 text-[#a1a4aa]"
                                    aria-hidden="true"
                                />
                                {tag}
                            </li>
                        ))}
                    </ul>
                </ContentSection>
            )}

            <ContentSection title="Application Deadline">
                <div className="mt-4 flex flex-wrap items-center gap-2 text-[13px] text-[#a0a0ab] sm:text-sm">
                    <span>Applications close on</span>
                    <JobTag icon={CalendarDays}>
                        {formatDeadline(job.deadline)}
                    </JobTag>
                </div>
            </ContentSection>
        </div>
    )
}
