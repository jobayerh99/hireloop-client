"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { ArrowLeft, Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

import { PageHeader } from "@/app/components/dashboard/PageHeader"
import { APPLICATION_STATUSES } from "@/lib/applications/constants"
import { browseSurface, pageContainer, secondaryButton } from "@/lib/styles"
import type { ApplicationStatus, JobApplication } from "@/lib/types/application"
import type { ManagedJob } from "@/lib/types/job"
import { cn } from "@/lib/utils"

import { ApplicationStatCards } from "./ApplicationStatCards"
import { ApplicationsPagination } from "./ApplicationsPagination"
import { RecruiterApplicationsTable } from "./RecruiterApplicationsTable"
import { updateApplicationStatus } from "@/lib/actions/applications"

type StatusFilter = ApplicationStatus | "all"

type RecruiterApplicationsViewProps = {
    job: ManagedJob
    applications: JobApplication[]
    now: number
}

const PAGE_SIZE = 8

export function RecruiterApplicationsView({
    job,
    applications: initialApplications,
    now,
}: RecruiterApplicationsViewProps) {
    const [applications, setApplications] = useState(initialApplications)
    const [query, setQuery] = useState("")
    const [statusFilter, setStatusFilter] = useState<StatusFilter>("all")
    const [page, setPage] = useState(1)

    const filtered = useMemo(() => {
        const search = query.trim().toLowerCase()

        return applications.filter((application) => {
            if (
                statusFilter !== "all" &&
                application.status !== statusFilter
            ) {
                return false
            }

            if (!search) return true

            return [application.applicantName, application.email].some((value) =>
                value.toLowerCase().includes(search)
            )
        })
    }, [applications, query, statusFilter])

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
    const currentPage = Math.min(page, totalPages)
    const visibleApplications = filtered.slice(
        (currentPage - 1) * PAGE_SIZE,
        currentPage * PAGE_SIZE
    )

    const countByStatus = (status: ApplicationStatus) =>
        applications.filter((application) => application.status === status)
            .length

    const stats = [
        { label: "Total applicants", value: applications.length },
        { label: "In review", value: countByStatus("Review") },
        { label: "Shortlisted", value: countByStatus("Shortlisted") },
        { label: "Interviews", value: countByStatus("Interview") },
    ]

    const emptyMessage =
        applications.length === 0
            ? "Applications submitted for this job will appear here."
            : "No applicants match your search or status filter."

    const handleStatusChange = async (
        id: string,
        status: ApplicationStatus
    ) => {

        const result = await updateApplicationStatus(id, { status })

        if (result.modifiedCount > 0) {
            setApplications((current) =>
                current.map((application) =>
                    application._id === id
                        ? { ...application, status }
                        : application
                )
            )
        }
    }

    return (
        <div className={cn(pageContainer, "space-y-6")}>
            <PageHeader
                breadcrumb={[
                    {
                        label: "Manage Jobs",
                        href: "/dashboard/recruiter/jobs",
                    },
                    { label: job.title },
                    { label: "Applications" },
                ]}
                title="Job Applications"
                description={`Review and update hiring status for applicants to ${job.title} at ${job.company}.`}
                action={
                    <Button
                        render={<Link href="/dashboard/recruiter/jobs" />}
                        nativeButton={false}
                        variant="outline"
                        className={secondaryButton}
                    >
                        <ArrowLeft className="size-4" aria-hidden="true" />
                        Back to jobs
                    </Button>
                }
            />

            <ApplicationStatCards stats={stats} />

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative w-full sm:w-[280px]">
                    <Search
                        className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-[#828997]"
                        aria-hidden="true"
                    />
                    <Input
                        type="search"
                        value={query}
                        onChange={(event) => {
                            setQuery(event.target.value)
                            setPage(1)
                        }}
                        placeholder="Search by name or email..."
                        aria-label="Search applicants"
                        className="h-10 rounded-lg border-white/10 bg-[#0c0c0f] pl-9 text-[13px] text-white placeholder:text-[#828997] focus-visible:border-white/20 dark:bg-[#0c0c0f]"
                    />
                </div>

                <div className="flex items-center gap-2">
                    <span className="text-[12px] font-medium text-[#6e6e78]">
                        Status
                    </span>
                    <Select
                        value={statusFilter}
                        onValueChange={(next) => {
                            setStatusFilter(next as StatusFilter)
                            setPage(1)
                        }}
                    >
                        <SelectTrigger
                            aria-label="Filter applicants by status"
                            className="h-10 w-[160px] rounded-lg border-white/10 bg-[#0c0c0f] px-3 text-[13px] text-[#ededef] dark:bg-[#0c0c0f] dark:hover:bg-[#1a1a1f]"
                        >
                            <SelectValue>
                                {statusFilter === "all"
                                    ? "All statuses"
                                    : statusFilter}
                            </SelectValue>
                        </SelectTrigger>

                        <SelectContent className="border border-white/10 bg-[#1e1e21] text-[#ededef]">
                            <SelectItem
                                value="all"
                                className="text-[12px] focus:bg-white/10 focus:text-white"
                            >
                                All statuses
                            </SelectItem>
                            {APPLICATION_STATUSES.map((status) => (
                                <SelectItem
                                    key={status}
                                    value={status}
                                    className="text-[12px] focus:bg-white/10 focus:text-white"
                                >
                                    {status}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <section
                aria-label="Applicants"
                className={cn("overflow-hidden", browseSurface)}
            >
                <RecruiterApplicationsTable
                    applications={visibleApplications}
                    now={now}
                    emptyMessage={emptyMessage}
                    onStatusChange={handleStatusChange}
                />

                <ApplicationsPagination
                    page={currentPage}
                    pageSize={PAGE_SIZE}
                    total={filtered.length}
                    onPageChange={setPage}
                />
            </section>
        </div>
    )
}
