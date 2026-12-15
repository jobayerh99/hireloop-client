import Link from "next/link"
import { FileText } from "lucide-react"

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

import { getCategoryMeta } from "@/lib/jobs/category"
import { formatRelativeTime } from "@/lib/applications/format"
import type { JobApplication } from "@/lib/types/application"

import { ApplicationStatusBadge } from "./ApplicationStatusBadge"

type ApplicationsTableProps = {
    applications: JobApplication[]
    now: number
    emptyMessage?: string
}

function JobMeta({ application }: { application: JobApplication }) {
    return (
        <p className="mt-0.5 text-[12px] leading-4 text-[#a0a0ab]">
            {application.jobType} • {application.isRemote ? "Remote" : "On-site"}
        </p>
    )
}

function AppliedAt({
    application,
    now,
}: {
    application: JobApplication
    now: number
}) {
    return (
        <time
            dateTime={application.appliedAt}
            className="text-[13px] leading-5 text-[#a0a0ab]"
        >
            {formatRelativeTime(application.appliedAt, now)}
        </time>
    )
}

function CategoryTile({ category }: { category: string }) {
    const { icon: Icon } = getCategoryMeta(category)

    return (
        <span className="flex size-8 shrink-0 items-center justify-center rounded bg-[#c6c6c7]">
            <Icon className="size-4 text-[#0b0b0c]" aria-hidden="true" />
        </span>
    )
}

export function ApplicationsTable({
    applications,
    now,
    emptyMessage = "Applications you submit will show up here.",
}: ApplicationsTableProps) {
    if (applications.length === 0) {
        return (
            <div className="flex flex-col items-center px-6 py-16 text-center">
                <span className="flex size-12 items-center justify-center rounded-xl bg-[#1a1a1f] text-[#a0a0ab]">
                    <FileText className="size-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 text-base font-semibold text-[#ededef]">
                    No applications found
                </h2>
                <p className="mt-1 max-w-xs text-[13px] text-[#a0a0ab]">
                    {emptyMessage}
                </p>
            </div>
        )
    }

    return (
        <>
            <div className="hidden md:block">
                <Table className="table-fixed">
                    <TableHeader className="bg-[#1a1a1f] [&_tr]:border-white/[0.07]">
                        <TableRow className="h-11 border-white/[0.07] hover:bg-transparent">
                            <TableHead className="w-[30%] pl-4 text-[12px] font-medium text-[#6e6e78]">
                                Job Title
                            </TableHead>
                            <TableHead className="w-[20%] px-4 text-[12px] font-medium text-[#6e6e78]">
                                Company
                            </TableHead>
                            <TableHead className="w-[15%] px-4 text-[12px] font-medium text-[#6e6e78]">
                                Applied
                            </TableHead>
                            <TableHead className="w-[18%] px-4 text-[12px] font-medium text-[#6e6e78]">
                                Status
                            </TableHead>
                            <TableHead className="w-[17%] pr-4 text-right text-[12px] font-medium text-[#6e6e78]">
                                Action
                            </TableHead>
                        </TableRow>
                    </TableHeader>

                    <TableBody>
                        {applications.map((application) => (
                            <TableRow
                                key={application._id}
                                className="h-16 border-white/[0.07] hover:bg-white/[0.02]"
                            >
                                <TableCell className="pl-4">
                                    <div className="flex items-center gap-3">
                                        <CategoryTile
                                            category={application.category}
                                        />
                                        <div className="min-w-0">
                                            <p className="truncate text-[13px] leading-5 font-medium text-[#ededef]">
                                                {application.jobTitle}
                                            </p>
                                            <JobMeta application={application} />
                                        </div>
                                    </div>
                                </TableCell>

                                <TableCell className="truncate px-4 text-[13px] leading-5 text-[#ededef]">
                                    {application.companyName}
                                </TableCell>

                                <TableCell className="px-4">
                                    <AppliedAt
                                        application={application}
                                        now={now}
                                    />
                                </TableCell>

                                <TableCell className="px-4">
                                    <ApplicationStatusBadge
                                        status={application.status}
                                    />
                                </TableCell>

                                <TableCell className="pr-4 text-right">
                                    <Link
                                        href={`/browse-jobs/${application.jobId}`}
                                        className="rounded text-[13px] leading-5 text-[#ededef] transition-colors outline-none hover:text-white focus-visible:ring-2 focus-visible:ring-brand/60"
                                    >
                                        Details
                                    </Link>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>

            <div className="divide-y divide-white/[0.07] md:hidden">
                {applications.map((application) => (
                    <article
                        key={application._id}
                        className="space-y-4 p-4"
                    >
                        <div className="flex items-start justify-between gap-3">
                            <div className="flex min-w-0 items-start gap-3">
                                <CategoryTile
                                    category={application.category}
                                />
                                <div className="min-w-0">
                                    <h2 className="truncate text-[13px] leading-5 font-medium text-[#ededef]">
                                        {application.jobTitle}
                                    </h2>
                                    <JobMeta application={application} />
                                </div>
                            </div>
                            <ApplicationStatusBadge
                                status={application.status}
                                className="shrink-0"
                            />
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="text-[13px] text-[#ededef]">
                                {application.companyName}
                            </p>
                            <div className="flex items-center gap-3">
                                <AppliedAt
                                    application={application}
                                    now={now}
                                />
                                <Link
                                    href={`/browse-jobs/${application.jobId}`}
                                    className="rounded text-[13px] font-medium text-[#ededef] outline-none hover:text-white focus-visible:ring-2 focus-visible:ring-brand/60"
                                >
                                    Details
                                </Link>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </>
    )
}
