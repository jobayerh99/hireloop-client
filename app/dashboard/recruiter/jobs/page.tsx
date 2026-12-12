"use client"

import React, { useEffect, useState } from "react"
import Link from "next/link"
import { Briefcase, Globe, MapPin, Plus, Users } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet"
import { Switch } from "@/components/ui/switch"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Textarea } from "@/components/ui/textarea"

import { PageHeader } from "@/app/components/dashboard/PageHeader"
import { JobActions } from "@/app/components/jobs/JobActions"
import { JobCategoryIcon } from "@/app/components/jobs/JobCategoryIcon"
import { JobStatusBadge } from "@/app/components/jobs/JobStatusBadge"
import { JobTypeBadge } from "@/app/components/jobs/JobTypeBadge"

import { getJobs } from "@/lib/api/jobs"
import { getCategoryMeta } from "@/lib/jobs/category"
import { JOB_CATEGORIES, JOB_TYPES, SALARY_FREQUENCIES } from "@/lib/jobs/constants"
import {
    formatCompensation,
    formatDeadline,
    formatLocation,
} from "@/lib/jobs/format"
import {
    formFieldCompact,
    formSelectCompact,
    formTextareaCompact,
    pageContainer,
    primaryButton,
    remoteSwitch,
    secondaryButton,
    surfaceCard,
    tableHeadCell,
    tableRow,
} from "@/lib/styles"
import type { JobFormData, JobStatus, ManagedJob } from "@/lib/types/job"
import { cn } from "@/lib/utils"

const tableColumns: { label: string; className?: string }[] = [
    { label: "Job Title & Dept", className: "px-5" },
    { label: "Company & Location" },
    { label: "Type" },
    { label: "Compensation" },
    { label: "Applicants" },
    { label: "Status" },
    { label: "Deadline" },
    { label: "Actions", className: "px-5 text-right" },
]

function MobileMeta({
    label,
    children,
}: {
    label: string
    children: React.ReactNode
}) {
    return (
        <div>
            <div className="text-[11px] tracking-wider text-[#5a5a60] uppercase">
                {label}
            </div>
            {children}
        </div>
    )
}

export default function ManageJobsPage() {
    const [editingJob, setEditingJob] = useState<ManagedJob | null>(null)
    const [jobs, setJobs] = useState<ManagedJob[]>([])

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const data = await getJobs()
                setJobs(data)
            } catch (error) {
                console.error("Failed to fetch jobs:", error)
            }
        }

        fetchJobs()
    }, [])

    const handleToggleStatus = (id: string) => {
        setJobs((prev) =>
            prev.map((job) => {
                if (job._id !== id) return job

                const nextStatus: JobStatus =
                    job.status === "Active" ? "Expired" : "Active"

                return {
                    ...job,
                    status: nextStatus,
                    postedLabel: nextStatus === "Expired" ? "Closed" : "Active now",
                }
            })
        )
    }

    const handleDelete = (id: string) => {
        setJobs((prev) => prev.filter((job) => job._id !== id))
    }

    const handleSaveEdit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (!editingJob) return

        const formData = new FormData(e.currentTarget)
        const updatedFields: JobFormData = {
            title: String(formData.get("title") ?? "").trim(),
            company: String(formData.get("company") ?? "").trim(),
            category: String(formData.get("category") ?? editingJob.category),
            type: String(formData.get("type") ?? editingJob.type),
            isRemote: formData.get("isRemote") === "on",
            location: String(formData.get("location") ?? "").trim(),
            deadline: String(formData.get("deadline") || "") || null,
            minSalary: Number(formData.get("minSalary") || 0),
            maxSalary: Number(formData.get("maxSalary") || 0),
            salaryFrequency: String(
                formData.get("salaryFrequency") || editingJob.salaryFrequency
            ),
            responsibilities: String(
                formData.get("responsibilities") ?? ""
            ).trim(),
            requirements: String(formData.get("requirements") ?? "").trim(),
        }

        setJobs((prev) =>
            prev.map((job) =>
                job._id === editingJob._id ? { ...job, ...updatedFields } : job
            )
        )
        setEditingJob(null)
    }

    return (
        <div className={pageContainer}>
            <PageHeader
                breadcrumb={[
                    { label: "Manage Jobs" },
                    { label: "Job Listings & Postings" },
                ]}
                title="Manage Job Posts"
                description="Review live listings, monitor applicants, and update job details across your organization."
                action={
                    <Button
                        render={<Link href="/dashboard/recruiter/jobs/new" />}
                        nativeButton={false}
                        className={primaryButton}
                    >
                        <Plus className="size-4" aria-hidden="true" />
                        New Job Post
                    </Button>
                }
            />

            <div className={cn("mt-7 overflow-hidden", surfaceCard)}>
                {jobs.length === 0 ? (
                    <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
                        <div className="flex size-12 items-center justify-center rounded-xl bg-[#232327] text-[#c3c0ff]">
                            <Briefcase className="size-6" aria-hidden="true" />
                        </div>
                        <h2 className="mt-4 text-base font-medium text-white">
                            No job posts found
                        </h2>
                        <p className="mt-1 max-w-sm text-sm text-[#a0a0ab]">
                            Create a new listing to start collecting applications.
                        </p>
                        <Button
                            render={<Link href="/dashboard/recruiter/jobs/new" />}
                            nativeButton={false}
                            className={cn("mt-5", primaryButton)}
                        >
                            <Plus className="size-4" aria-hidden="true" />
                            New Job Post
                        </Button>
                    </div>
                ) : (
                    <>
                        {/* Desktop & Tablet Responsive Table */}
                        <div className="hidden md:block">
                            <Table>
                                <TableHeader className="bg-[#0b0b0c] [&_tr]:border-[#232327]">
                                    <TableRow className="hover:bg-transparent">
                                        {tableColumns.map((column) => (
                                            <TableHead
                                                key={column.label}
                                                className={cn(
                                                    tableHeadCell,
                                                    column.className
                                                )}
                                            >
                                                {column.label}
                                            </TableHead>
                                        ))}
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {jobs.map((job, idx) => {
                                        const category = getCategoryMeta(job.category)
                                        const isActive = job.status === "Active"

                                        return (
                                            <TableRow key={job._id} className={tableRow}>
                                                {/* Job Title & Dept */}
                                                <TableCell className="px-5 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <JobCategoryIcon category={job.category} />
                                                        <div className="min-w-0">
                                                            <div className="truncate text-[14px] leading-5 font-semibold text-white">
                                                                {job.title}
                                                            </div>
                                                            <div
                                                                className={cn(
                                                                    "text-[11px] leading-5 font-medium",
                                                                    category.labelColor
                                                                )}
                                                            >
                                                                {job.category}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </TableCell>

                                                {/* Company & Location */}
                                                <TableCell className="px-3 py-4">
                                                    <div className="text-[13px] leading-5 font-medium text-white">
                                                        {job.company}
                                                    </div>
                                                    <div className="flex items-center gap-1.5 text-[12px] leading-5 text-[#a0a0ab]">
                                                        {job.isRemote ? (
                                                            <Globe
                                                                className="size-3.5 shrink-0 text-[#a0a0ab]"
                                                                aria-hidden="true"
                                                            />
                                                        ) : (
                                                            <MapPin
                                                                className="size-3.5 shrink-0 text-[#a0a0ab]"
                                                                aria-hidden="true"
                                                            />
                                                        )}
                                                        <span className="truncate">
                                                            {formatLocation(
                                                                job.isRemote,
                                                                job.location
                                                            )}
                                                        </span>
                                                    </div>
                                                </TableCell>

                                                {/* Type */}
                                                <TableCell className="px-3 py-4">
                                                    <JobTypeBadge type={job.type} />
                                                </TableCell>

                                                {/* Compensation */}
                                                <TableCell className="px-3 py-4 text-[13px] font-medium text-white">
                                                    {formatCompensation(
                                                        job.minSalary,
                                                        job.maxSalary,
                                                        job.salaryFrequency
                                                    )}
                                                </TableCell>

                                                {/* Applicants */}
                                                <TableCell className="px-3 py-4">
                                                    <div
                                                        className={cn(
                                                            "inline-flex items-center gap-1.5 text-[13px] font-semibold",
                                                            idx === 0
                                                                ? "text-[#c3c0ff]"
                                                                : "text-[#d4d4d8]"
                                                        )}
                                                    >
                                                        <Users
                                                            className="size-4"
                                                            aria-hidden="true"
                                                        />
                                                        <span>
                                                            {job.applicantsCount} Candidates
                                                        </span>
                                                    </div>
                                                </TableCell>

                                                {/* Status */}
                                                <TableCell className="px-3 py-4">
                                                    <JobStatusBadge status={job.status} />
                                                </TableCell>

                                                {/* Deadline */}
                                                <TableCell className="px-3 py-4">
                                                    <div
                                                        className={cn(
                                                            "text-[13px] leading-5 font-medium",
                                                            isActive
                                                                ? "text-white"
                                                                : "text-[#a0a0ab]"
                                                        )}
                                                    >
                                                        {formatDeadline(job.deadline)}
                                                    </div>
                                                    <div className="text-[11px] leading-5 text-[#5a5a60]">
                                                        {job.postedLabel}
                                                    </div>
                                                </TableCell>

                                                {/* Actions */}
                                                <TableCell className="px-5 py-4 text-right">
                                                    <JobActions
                                                        job={job}
                                                        onEdit={() => setEditingJob(job)}
                                                        onToggleStatus={() =>
                                                            handleToggleStatus(job._id)
                                                        }
                                                        onDelete={handleDelete}
                                                    />
                                                </TableCell>
                                            </TableRow>
                                        )
                                    })}
                                </TableBody>
                            </Table>
                        </div>

                        {/* Mobile Card Layout (< md) */}
                        <div className="divide-y divide-[#232327] md:hidden">
                            {jobs.map((job, idx) => {
                                const category = getCategoryMeta(job.category)

                                return (
                                    <div key={job._id} className="space-y-4 p-4">
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="flex items-center gap-3">
                                                <JobCategoryIcon category={job.category} />
                                                <div>
                                                    <h2 className="text-sm font-semibold text-white">
                                                        {job.title}
                                                    </h2>
                                                    <p
                                                        className={cn(
                                                            "text-[11px] font-medium",
                                                            category.labelColor
                                                        )}
                                                    >
                                                        {job.category}
                                                    </p>
                                                </div>
                                            </div>

                                            <JobStatusBadge
                                                status={job.status}
                                                className="shrink-0"
                                            />
                                        </div>

                                        <div className="grid grid-cols-2 gap-3 text-xs">
                                            <MobileMeta label="Company & Location">
                                                <div className="mt-0.5 font-medium text-white">
                                                    {job.company}
                                                </div>
                                                <div className="mt-0.5 flex items-center gap-1 text-[#a0a0ab]">
                                                    {job.isRemote ? (
                                                        <Globe
                                                            className="size-3 shrink-0"
                                                            aria-hidden="true"
                                                        />
                                                    ) : (
                                                        <MapPin
                                                            className="size-3 shrink-0"
                                                            aria-hidden="true"
                                                        />
                                                    )}
                                                    <span className="truncate">
                                                        {formatLocation(
                                                            job.isRemote,
                                                            job.location
                                                        )}
                                                    </span>
                                                </div>
                                            </MobileMeta>

                                            <MobileMeta label="Compensation">
                                                <div className="mt-0.5 font-medium text-white">
                                                    {formatCompensation(
                                                        job.minSalary,
                                                        job.maxSalary,
                                                        job.salaryFrequency
                                                    )}
                                                </div>
                                                <JobTypeBadge
                                                    type={job.type}
                                                    className="mt-1 px-2.5 py-0.5"
                                                />
                                            </MobileMeta>

                                            <MobileMeta label="Applicants">
                                                <div
                                                    className={cn(
                                                        "mt-0.5 inline-flex items-center gap-1 font-semibold",
                                                        idx === 0
                                                            ? "text-[#c3c0ff]"
                                                            : "text-[#d4d4d8]"
                                                    )}
                                                >
                                                    <Users
                                                        className="size-3.5"
                                                        aria-hidden="true"
                                                    />
                                                    {job.applicantsCount} Candidates
                                                </div>
                                            </MobileMeta>

                                            <MobileMeta label="Deadline">
                                                <div className="mt-0.5 font-medium text-white">
                                                    {formatDeadline(job.deadline)}
                                                </div>
                                                <div className="text-[11px] text-[#5a5a60]">
                                                    {job.postedLabel}
                                                </div>
                                            </MobileMeta>
                                        </div>

                                        <JobActions
                                            job={job}
                                            onEdit={() => setEditingJob(job)}
                                            onToggleStatus={() =>
                                                handleToggleStatus(job._id)
                                            }
                                            onDelete={handleDelete}
                                            layout="bar"
                                        />
                                    </div>
                                )
                            })}
                        </div>
                    </>
                )}
            </div>

            {/* Update Job Sheet (editing JobFormData fields) */}
            <Sheet
                open={editingJob !== null}
                onOpenChange={(open) => {
                    if (!open) setEditingJob(null)
                }}
            >
                <SheetContent
                    side="right"
                    className="w-full overflow-y-auto border-l border-[#232327] bg-[#151516] p-0 text-white sm:max-w-lg"
                >
                    {editingJob && (
                        <form
                            key={editingJob._id}
                            onSubmit={handleSaveEdit}
                            className="flex h-full flex-col"
                        >
                            <SheetHeader className="border-b border-[#232327] px-6 py-5">
                                <SheetTitle className="text-lg font-medium text-white">
                                    Update Job Post
                                </SheetTitle>
                                <SheetDescription className="text-xs text-[#a0a0ab]">
                                    Modify position specifications, compensation range, and
                                    requirements for this listing.
                                </SheetDescription>
                            </SheetHeader>

                            <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
                                <FieldGroup className="gap-4">
                                    <Field className="gap-1.5">
                                        <FieldLabel htmlFor="edit-title">
                                            Job Title *
                                        </FieldLabel>
                                        <Input
                                            id="edit-title"
                                            name="title"
                                            required
                                            defaultValue={editingJob.title}
                                            className={formFieldCompact}
                                        />
                                    </Field>

                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <Field className="gap-1.5">
                                            <FieldLabel htmlFor="edit-company">
                                                Company Name *
                                            </FieldLabel>
                                            <Input
                                                id="edit-company"
                                                name="company"
                                                required
                                                defaultValue={editingJob.company}
                                                className={formFieldCompact}
                                            />
                                        </Field>

                                        <Field className="gap-1.5">
                                            <FieldLabel htmlFor="edit-category">
                                                Job Category *
                                            </FieldLabel>
                                            <Select
                                                name="category"
                                                defaultValue={editingJob.category}
                                            >
                                                <SelectTrigger
                                                    id="edit-category"
                                                    className={formSelectCompact}
                                                >
                                                    <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {JOB_CATEGORIES.map((category) => (
                                                        <SelectItem
                                                            key={category}
                                                            value={category}
                                                        >
                                                            {category}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </Field>
                                    </div>

                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <Field className="gap-1.5">
                                            <FieldLabel htmlFor="edit-type">
                                                Job Type *
                                            </FieldLabel>
                                            <Select
                                                name="type"
                                                defaultValue={editingJob.type}
                                            >
                                                <SelectTrigger
                                                    id="edit-type"
                                                    className={formSelectCompact}
                                                >
                                                    <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {JOB_TYPES.map((jobType) => (
                                                        <SelectItem
                                                            key={jobType}
                                                            value={jobType}
                                                        >
                                                            {jobType}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </Field>

                                        <Field className="gap-1.5">
                                            <FieldLabel htmlFor="edit-deadline">
                                                Application Deadline
                                            </FieldLabel>
                                            <Input
                                                id="edit-deadline"
                                                name="deadline"
                                                type="date"
                                                defaultValue={editingJob.deadline ?? ""}
                                                className={`${formFieldCompact} [color-scheme:dark]`}
                                            />
                                        </Field>
                                    </div>

                                    <div className="flex items-center justify-between gap-4 rounded-xl border border-[#232327] bg-[#1e1e21] px-3.5 py-2.5">
                                        <div>
                                            <div className="text-sm font-medium text-white">
                                                Remote Work Allowed
                                            </div>
                                            <div className="text-xs text-[#a0a0ab]">
                                                Accept distributed candidate applications
                                            </div>
                                        </div>
                                        <Switch
                                            id="edit-isRemote"
                                            name="isRemote"
                                            defaultChecked={editingJob.isRemote}
                                            className={remoteSwitch}
                                        />
                                    </div>

                                    <Field className="gap-1.5">
                                        <FieldLabel htmlFor="edit-location">
                                            Job Location *
                                        </FieldLabel>
                                        <Input
                                            id="edit-location"
                                            name="location"
                                            required
                                            defaultValue={editingJob.location}
                                            className={formFieldCompact}
                                        />
                                    </Field>

                                    <div className="grid gap-3 sm:grid-cols-3">
                                        <Field className="gap-1.5">
                                            <FieldLabel htmlFor="edit-minSalary">
                                                Min Salary
                                            </FieldLabel>
                                            <Input
                                                id="edit-minSalary"
                                                name="minSalary"
                                                type="number"
                                                min="0"
                                                defaultValue={editingJob.minSalary}
                                                className={formFieldCompact}
                                            />
                                        </Field>

                                        <Field className="gap-1.5">
                                            <FieldLabel htmlFor="edit-maxSalary">
                                                Max Salary
                                            </FieldLabel>
                                            <Input
                                                id="edit-maxSalary"
                                                name="maxSalary"
                                                type="number"
                                                min="0"
                                                defaultValue={editingJob.maxSalary}
                                                className={formFieldCompact}
                                            />
                                        </Field>

                                        <Field className="gap-1.5">
                                            <FieldLabel htmlFor="edit-frequency">
                                                Frequency
                                            </FieldLabel>
                                            <Select
                                                name="salaryFrequency"
                                                defaultValue={editingJob.salaryFrequency}
                                            >
                                                <SelectTrigger
                                                    id="edit-frequency"
                                                    className={formSelectCompact}
                                                >
                                                    <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {SALARY_FREQUENCIES.map((frequency) => (
                                                        <SelectItem
                                                            key={frequency}
                                                            value={frequency}
                                                        >
                                                            {frequency}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </Field>
                                    </div>

                                    <Field className="gap-1.5">
                                        <FieldLabel htmlFor="edit-responsibilities">
                                            Key Responsibilities *
                                        </FieldLabel>
                                        <Textarea
                                            id="edit-responsibilities"
                                            name="responsibilities"
                                            required
                                            defaultValue={editingJob.responsibilities}
                                            className={formTextareaCompact}
                                        />
                                    </Field>

                                    <Field className="gap-1.5">
                                        <FieldLabel htmlFor="edit-requirements">
                                            Qualifications &amp; Requirements *
                                        </FieldLabel>
                                        <Textarea
                                            id="edit-requirements"
                                            name="requirements"
                                            required
                                            defaultValue={editingJob.requirements}
                                            className={formTextareaCompact}
                                        />
                                    </Field>
                                </FieldGroup>
                            </div>

                            <SheetFooter className="border-t border-[#232327] px-6 py-4 sm:flex-row sm:justify-end">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setEditingJob(null)}
                                    className={secondaryButton}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    type="submit"
                                    className={cn(primaryButton, "px-5")}
                                >
                                    Save Changes
                                </Button>
                            </SheetFooter>
                        </form>
                    )}
                </SheetContent>
            </Sheet>
        </div>
    )
}
