import { Users } from "lucide-react"

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

import { formatRelativeTime } from "@/lib/applications/format"
import { getInitials } from "@/lib/format"
import type { ApplicationStatus, JobApplication } from "@/lib/types/application"

import { ApplicationStatusBadge } from "./ApplicationStatusBadge"
import { ApplicationStatusSelect } from "./ApplicationStatusSelect"

type RecruiterApplicationsTableProps = {
    applications: JobApplication[]
    now: number
    emptyMessage: string
    onStatusChange: (applicationId: string, status: ApplicationStatus) => void
}

function ApplicantCell({ application }: { application: JobApplication }) {
    return (
        <div className="flex items-center gap-3">
            <span
                aria-hidden="true"
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#232327] text-[12px] font-semibold text-[#c3c0ff]"
            >
                {getInitials(application.applicantName)}
            </span>

            <div className="min-w-0">
                <p className="truncate text-[13px] leading-5 font-medium text-[#ededef]">
                    {application.applicantName}
                </p>
                <p className="truncate text-[12px] leading-4 text-[#a0a0ab]">
                    {application.email}
                </p>
            </div>
        </div>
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
            title={application.appliedAt}
            className="text-[13px] leading-5 text-[#a0a0ab]"
        >
            {formatRelativeTime(application.appliedAt, now)}
        </time>
    )
}

export function RecruiterApplicationsTable({
    applications,
    now,
    emptyMessage,
    onStatusChange,
}: RecruiterApplicationsTableProps) {
    if (applications.length === 0) {
        return (
            <div className="flex flex-col items-center px-6 py-16 text-center">
                <span className="flex size-12 items-center justify-center rounded-xl bg-[#1a1a1f] text-[#a0a0ab]">
                    <Users className="size-5" aria-hidden="true" />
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
                            <TableHead className="w-[36%] pl-4 text-[12px] font-medium text-[#6e6e78]">
                                Applicant
                            </TableHead>
                            <TableHead className="w-[18%] px-4 text-[12px] font-medium text-[#6e6e78]">
                                Applied
                            </TableHead>
                            <TableHead className="w-[18%] px-4 text-[12px] font-medium text-[#6e6e78]">
                                Status
                            </TableHead>
                            <TableHead className="w-[28%] pr-4 text-right text-[12px] font-medium text-[#6e6e78]">
                                Update status
                            </TableHead>
                        </TableRow>
                    </TableHeader>

                    <TableBody>
                        {applications.map((application) => (
                            <TableRow
                                key={application._id}
                                className="h-[68px] border-white/[0.07] hover:bg-white/[0.02]"
                            >
                                <TableCell className="pl-4">
                                    <ApplicantCell application={application} />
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

                                <TableCell className="pr-4">
                                    <div className="flex justify-end">
                                        <ApplicationStatusSelect
                                            value={application.status}
                                            applicantName={
                                                application.applicantName
                                            }
                                            onChange={(status) =>
                                                onStatusChange(
                                                    application._id,
                                                    status
                                                )
                                            }
                                        />
                                    </div>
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
                            <ApplicantCell application={application} />
                            <ApplicationStatusBadge
                                status={application.status}
                                className="shrink-0"
                            />
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="text-[11px] leading-4 text-[#6e6e78]">
                                Applied{" "}
                                <AppliedAt
                                    application={application}
                                    now={now}
                                />
                            </div>

                            <ApplicationStatusSelect
                                value={application.status}
                                applicantName={application.applicantName}
                                onChange={(status) =>
                                    onStatusChange(application._id, status)
                                }
                            />
                        </div>
                    </article>
                ))}
            </div>
        </>
    )
}
