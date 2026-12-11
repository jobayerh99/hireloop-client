"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
    Briefcase,
    ChevronRight,
    Code2,
    Globe,
    Layers,
    MapPin,
    Megaphone,
    MoreVertical,
    Palette,
    Plus,
    Server,
    ShieldCheck,
    SquarePen,
    Trash2,
    Users,
} from "lucide-react"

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
import type { JobFormData } from "@/lib/types/job"

type JobStatus = "Active" | "Expired"

type ManagedJob = JobFormData & {
    id: string
    applicantsCount: number
    status: JobStatus
    postedLabel: string
}

const jobCategories = [
    "Engineering & Tech",
    "Design",
    "Product",
    "Marketing",
    "Sales",
    "Finance",
    "Operations",
    "Customer Support",
    "Human Resources",
    "Other",
]

const jobTypes = ["Full-time", "Part-time", "Contract", "Internship"]

const salaryFrequencies = ["per hour", "per month", "per year"]

const initialDummyJobs: ManagedJob[] = [
    {
        id: "job-1",
        title: "Frontend Developer",
        company: "HirePulse Network",
        category: "Engineering & Tech",
        type: "Full-time",
        isRemote: true,
        location: "New York, USA",
        deadline: "2025-05-30",
        minSalary: 25,
        maxSalary: 40,
        salaryFrequency: "per hour",
        responsibilities:
            "Build accessible, responsive React and Next.js interfaces for HirePulse talent workflows and collaborate closely with product designers.",
        requirements:
            "3+ years of TypeScript and React experience, strong Tailwind CSS fundamentals, and familiarity with modern app routers.",
        applicantsCount: 34,
        status: "Active",
        postedLabel: "Posted 4d ago",
    },
    {
        id: "job-2",
        title: "Senior Product Designer",
        company: "HirePulse Labs",
        category: "Design",
        type: "Full-time",
        isRemote: false,
        location: "London, UK (Hybrid)",
        deadline: "2025-06-14",
        minSalary: 90000,
        maxSalary: 115000,
        salaryFrequency: "per year",
        responsibilities:
            "Own end-to-end design systems, user flows, and interactive prototypes across recruiter and candidate surfaces.",
        requirements:
            "5+ years in SaaS product design, mastery of Figma component systems, and experience running usability research.",
        applicantsCount: 19,
        status: "Active",
        postedLabel: "Posted 1w ago",
    },
    {
        id: "job-3",
        title: "DevOps Specialist",
        company: "HirePulse Platform",
        category: "Operations",
        type: "Full-time",
        isRemote: false,
        location: "Berlin, Germany",
        deadline: "2025-06-30",
        minSalary: 95000,
        maxSalary: 120000,
        salaryFrequency: "per year",
        responsibilities:
            "Maintain Kubernetes clusters, CI/CD pipelines, observability dashboards, and zero-downtime deployment workflows.",
        requirements:
            "Hands-on experience with AWS/GCP, Terraform, Docker, and production incident response.",
        applicantsCount: 12,
        status: "Active",
        postedLabel: "Posted 2w ago",
    },
    {
        id: "job-4",
        title: "Product Marketing Lead",
        company: "HirePulse Network",
        category: "Marketing",
        type: "Full-time",
        isRemote: true,
        location: "EU/US",
        deadline: "2025-07-15",
        minSalary: 80000,
        maxSalary: 105000,
        salaryFrequency: "per year",
        responsibilities:
            "Craft go-to-market messaging, launch campaigns, and positioning for enterprise recruiting features.",
        requirements:
            "4+ years in B2B SaaS product marketing with proven track record driving pipeline and adoption.",
        applicantsCount: 27,
        status: "Active",
        postedLabel: "Posted 5d ago",
    },
    {
        id: "job-5",
        title: "QA Automation Engineer",
        company: "HirePulse Platform",
        category: "Product",
        type: "Part-time",
        isRemote: false,
        location: "Dublin, Ireland (Hybrid)",
        deadline: "2025-05-01",
        minSalary: 35,
        maxSalary: 50,
        salaryFrequency: "per hour",
        responsibilities:
            "Design and maintain end-to-end Playwright test suites and API contract verification across release pipelines.",
        requirements:
            "Strong Playwright/Cypress automation experience, TypeScript fluency, and CI integration skills.",
        applicantsCount: 8,
        status: "Expired",
        postedLabel: "Closed",
    },
]

function getCategoryStyle(category: string) {
    switch (category) {
        case "Engineering & Tech":
            return {
                icon: Code2,
                iconColor: "text-[#5c53fe]",
                labelColor: "text-[#38bdf8]",
            }
        case "Design":
            return {
                icon: Palette,
                iconColor: "text-[#f97316]",
                labelColor: "text-[#f97316]",
            }
        case "Operations":
            return {
                icon: Server,
                iconColor: "text-[#38bdf8]",
                labelColor: "text-[#38bdf8]",
            }
        case "Marketing":
            return {
                icon: Megaphone,
                iconColor: "text-[#c3c0ff]",
                labelColor: "text-[#c3c0ff]",
            }
        case "Product":
            return {
                icon: ShieldCheck,
                iconColor: "text-[#818cf8]",
                labelColor: "text-[#c7d2fe]",
            }
        default:
            return {
                icon: Layers,
                iconColor: "text-[#c3c0ff]",
                labelColor: "text-[#a0a0ab]",
            }
    }
}

function formatAmount(value: number, frequency: string) {
    if (frequency === "per year" && value >= 1000) {
        const k = value / 1000
        return `$${Number.isInteger(k) ? k : k.toFixed(1)}k`
    }
    return `$${value.toLocaleString("en-US")}`
}

function formatCompensation(
    minSalary: number,
    maxSalary: number,
    salaryFrequency: string
) {
    const unitMap: Record<string, string> = {
        "per hour": "hr",
        "per month": "mo",
        "per year": "yr",
    }
    const unit = unitMap[salaryFrequency] ?? salaryFrequency

    if (!minSalary && !maxSalary) return "Negotiable"
    if (minSalary && maxSalary) {
        return `${formatAmount(minSalary, salaryFrequency)} – ${formatAmount(maxSalary, salaryFrequency)} / ${unit}`
    }
    const single = minSalary || maxSalary
    return `${formatAmount(single, salaryFrequency)} / ${unit}`
}

function formatLocation(isRemote: boolean, location: string) {
    if (isRemote && location) {
        return location.toLowerCase().includes("remote")
            ? location
            : `Remote (${location})`
    }
    if (isRemote) return "Remote"
    return location || "Location TBD"
}

function formatDeadline(deadline: string | null) {
    if (!deadline) return "No deadline"
    const parsed = new Date(`${deadline}T00:00:00`)
    if (Number.isNaN(parsed.getTime())) return deadline
    return parsed.toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
    })
}

const fieldStyles =
    "h-10 rounded-xl border-[#232327] bg-[#1e1e21] px-3.5 text-sm text-white placeholder:text-[#a0a0ab] focus-visible:border-brand/60"

export default function ManageJobsPage() {
    const [jobs, setJobs] = useState<ManagedJob[]>(initialDummyJobs)
    const [editingJob, setEditingJob] = useState<ManagedJob | null>(null)

    const handleDelete = (id: string) => {
        setJobs((prev) => prev.filter((job) => job.id !== id))
    }

    const handleToggleStatus = (id: string) => {
        setJobs((prev) =>
            prev.map((job) => {
                if (job.id !== id) return job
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
                job.id === editingJob.id ? { ...job, ...updatedFields } : job
            )
        )
        setEditingJob(null)
    }

    return (
        <div className="mx-auto w-full max-w-[1395px] px-4 py-6 sm:px-6 sm:py-8">
            {/* Top Breadcrumb & Page Headings */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <nav
                        aria-label="Breadcrumb"
                        className="flex items-center gap-2 text-[13px] text-[#a0a0ab]"
                    >
                        <span className="transition-colors hover:text-white">
                            Manage Jobs
                        </span>
                        <ChevronRight
                            className="size-3 text-[#a0a0ab]"
                            aria-hidden="true"
                        />
                        <span className="font-medium text-[#c3c0ff]">
                            Job Listings &amp; Postings
                        </span>
                    </nav>

                    <h1 className="mt-2 text-2xl font-medium tracking-[-0.8px] text-white sm:text-[32px] sm:leading-[42px]">
                        Manage Job Posts
                    </h1>

                    <p className="mt-1 text-sm text-[#a0a0ab]">
                        Review live listings, monitor applicants, and update job details
                        across your organization.
                    </p>
                </div>

                <Button
                    render={<Link href="/dashboard/recruiter/jobs/new" />}
                    className="h-10 shrink-0 rounded-xl bg-brand px-4 text-sm font-medium text-white hover:bg-brand-hover"
                >
                    <Plus className="size-4" aria-hidden="true" />
                    New Job Post
                </Button>
            </div>

            {/* Main Table Surface */}
            <div className="mt-7 overflow-hidden rounded-2xl border border-[#232327] bg-[#151516]">
                {jobs.length === 0 ? (
                    <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
                        <div className="flex size-12 items-center justify-center rounded-xl bg-[#232327] text-[#c3c0ff]">
                            <Briefcase className="size-6" aria-hidden="true" />
                        </div>
                        <h2 className="mt-4 text-base font-medium text-white">
                            No job posts found
                        </h2>
                        <p className="mt-1 max-w-sm text-sm text-[#a0a0ab]">
                            Create a new listing to start collecting applications, or restore
                            the sample listings.
                        </p>
                        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                            <Button
                                render={<Link href="/dashboard/recruiter/jobs/new" />}
                                className="h-9 rounded-xl bg-brand px-4 text-sm font-medium text-white hover:bg-brand-hover"
                            >
                                <Plus className="size-4" aria-hidden="true" />
                                New Job Post
                            </Button>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setJobs(initialDummyJobs)}
                                className="h-9 rounded-xl border-[#232327] bg-[#1f1f1f] px-4 text-sm text-white hover:bg-[#232327]"
                            >
                                Restore Sample Data
                            </Button>
                        </div>
                    </div>
                ) : (
                    <>
                        {/* Desktop & Tablet Responsive Table */}
                        <div className="hidden md:block">
                            <Table>
                                <TableHeader className="bg-[#0b0b0c] [&_tr]:border-[#232327]">
                                    <TableRow className="hover:bg-transparent">
                                        <TableHead className="h-[50px] px-5 text-[12px] font-semibold tracking-[0.6px] text-[#a0a0ab] uppercase">
                                            Job Title &amp; Dept
                                        </TableHead>
                                        <TableHead className="h-[50px] px-3 text-[12px] font-semibold tracking-[0.6px] text-[#a0a0ab] uppercase">
                                            Company &amp; Location
                                        </TableHead>
                                        <TableHead className="h-[50px] px-3 text-[12px] font-semibold tracking-[0.6px] text-[#a0a0ab] uppercase">
                                            Type
                                        </TableHead>
                                        <TableHead className="h-[50px] px-3 text-[12px] font-semibold tracking-[0.6px] text-[#a0a0ab] uppercase">
                                            Compensation
                                        </TableHead>
                                        <TableHead className="h-[50px] px-3 text-[12px] font-semibold tracking-[0.6px] text-[#a0a0ab] uppercase">
                                            Applicants
                                        </TableHead>
                                        <TableHead className="h-[50px] px-3 text-[12px] font-semibold tracking-[0.6px] text-[#a0a0ab] uppercase">
                                            Status
                                        </TableHead>
                                        <TableHead className="h-[50px] px-3 text-[12px] font-semibold tracking-[0.6px] text-[#a0a0ab] uppercase">
                                            Deadline
                                        </TableHead>
                                        <TableHead className="h-[50px] px-5 text-right text-[12px] font-semibold tracking-[0.6px] text-[#a0a0ab] uppercase">
                                            Actions
                                        </TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {jobs.map((job, idx) => {
                                        const catStyle = getCategoryStyle(job.category)
                                        const CategoryIcon = catStyle.icon
                                        const isActive = job.status === "Active"

                                        return (
                                            <TableRow
                                                key={job.id}
                                                className="h-[77px] border-[#232327] transition-colors hover:bg-[#1a1a1d]/70"
                                            >
                                                {/* Job Title & Dept */}
                                                <TableCell className="px-5 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#232327]">
                                                            <CategoryIcon
                                                                className={`size-4 ${catStyle.iconColor}`}
                                                                aria-hidden="true"
                                                            />
                                                        </div>
                                                        <div className="min-w-0">
                                                            <div className="truncate text-[14px] leading-5 font-semibold text-white">
                                                                {job.title}
                                                            </div>
                                                            <div
                                                                className={`text-[11px] leading-5 font-medium ${catStyle.labelColor}`}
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
                                                            {formatLocation(job.isRemote, job.location)}
                                                        </span>
                                                    </div>
                                                </TableCell>

                                                {/* Type */}
                                                <TableCell className="px-3 py-4">
                                                    <span className="inline-flex items-center rounded-full border border-[#232327] bg-[#1f1f1f] px-3 py-1 text-[11px] leading-5 font-medium text-[#d4d4d8]">
                                                        {job.type}
                                                    </span>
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
                                                        className={`inline-flex items-center gap-1.5 text-[13px] font-semibold ${
                                                            idx === 0
                                                                ? "text-[#c3c0ff]"
                                                                : "text-[#d4d4d8]"
                                                        }`}
                                                    >
                                                        <Users className="size-4" aria-hidden="true" />
                                                        <span>{job.applicantsCount} Candidates</span>
                                                    </div>
                                                </TableCell>

                                                {/* Status */}
                                                <TableCell className="px-3 py-4">
                                                    {isActive ? (
                                                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#14532d]/40 px-2.5 py-1 text-[11px] leading-5 font-medium text-[#4ade80]">
                                                            <span
                                                                className="size-1.5 rounded-full bg-[#4ade80]"
                                                                aria-hidden="true"
                                                            />
                                                            Active
                                                        </span>
                                                    ) : (
                                                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1f1f1f] px-2.5 py-1 text-[11px] leading-5 font-medium text-[#a0a0ab]">
                                                            <span
                                                                className="size-1.5 rounded-full bg-[#5a5a60]"
                                                                aria-hidden="true"
                                                            />
                                                            Expired
                                                        </span>
                                                    )}
                                                </TableCell>

                                                {/* Deadline */}
                                                <TableCell className="px-3 py-4">
                                                    <div
                                                        className={`text-[13px] leading-5 font-medium ${
                                                            isActive
                                                                ? "text-white"
                                                                : "text-[#a0a0ab]"
                                                        }`}
                                                    >
                                                        {formatDeadline(job.deadline)}
                                                    </div>
                                                    <div className="text-[11px] leading-5 text-[#5a5a60]">
                                                        {job.postedLabel}
                                                    </div>
                                                </TableCell>

                                                {/* Actions */}
                                                <TableCell className="px-5 py-4 text-right">
                                                    <div className="inline-flex items-center justify-end gap-1.5">
                                                        <button
                                                            type="button"
                                                            onClick={() => setEditingJob(job)}
                                                            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg bg-[#5c53fe]/20 px-3 text-[12px] font-medium text-[#c3c0ff] transition-colors hover:bg-[#5c53fe]/30"
                                                        >
                                                            <SquarePen
                                                                className="size-3.5"
                                                                aria-hidden="true"
                                                            />
                                                            Update
                                                        </button>

                                                        <button
                                                            type="button"
                                                            onClick={() => handleDelete(job.id)}
                                                            aria-label={`Delete ${job.title}`}
                                                            title={`Delete ${job.title}`}
                                                            className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg bg-[#1f1f1f] text-[#a0a0ab] transition-colors hover:bg-destructive/20 hover:text-destructive"
                                                        >
                                                            <Trash2
                                                                className="size-4"
                                                                aria-hidden="true"
                                                            />
                                                        </button>

                                                        <button
                                                            type="button"
                                                            onClick={() => handleToggleStatus(job.id)}
                                                            aria-label={`Toggle status for ${job.title}`}
                                                            title={
                                                                isActive
                                                                    ? "Mark as Expired"
                                                                    : "Re-activate listing"
                                                            }
                                                            className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg text-[#a1a4aa] transition-colors hover:bg-[#1f1f1f] hover:text-white"
                                                        >
                                                            <MoreVertical
                                                                className="size-4"
                                                                aria-hidden="true"
                                                            />
                                                        </button>
                                                    </div>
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
                                const catStyle = getCategoryStyle(job.category)
                                const CategoryIcon = catStyle.icon
                                const isActive = job.status === "Active"

                                return (
                                    <div key={job.id} className="space-y-4 p-4">
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="flex items-center gap-3">
                                                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#232327]">
                                                    <CategoryIcon
                                                        className={`size-4 ${catStyle.iconColor}`}
                                                        aria-hidden="true"
                                                    />
                                                </div>
                                                <div>
                                                    <h2 className="text-sm font-semibold text-white">
                                                        {job.title}
                                                    </h2>
                                                    <p
                                                        className={`text-[11px] font-medium ${catStyle.labelColor}`}
                                                    >
                                                        {job.category}
                                                    </p>
                                                </div>
                                            </div>

                                            {isActive ? (
                                                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#14532d]/40 px-2.5 py-1 text-[11px] font-medium text-[#4ade80]">
                                                    <span
                                                        className="size-1.5 rounded-full bg-[#4ade80]"
                                                        aria-hidden="true"
                                                    />
                                                    Active
                                                </span>
                                            ) : (
                                                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#1f1f1f] px-2.5 py-1 text-[11px] font-medium text-[#a0a0ab]">
                                                    <span
                                                        className="size-1.5 rounded-full bg-[#5a5a60]"
                                                        aria-hidden="true"
                                                    />
                                                    Expired
                                                </span>
                                            )}
                                        </div>

                                        <div className="grid grid-cols-2 gap-3 text-xs">
                                            <div>
                                                <div className="text-[11px] uppercase tracking-wider text-[#5a5a60]">
                                                    Company &amp; Location
                                                </div>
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
                                                        {formatLocation(job.isRemote, job.location)}
                                                    </span>
                                                </div>
                                            </div>

                                            <div>
                                                <div className="text-[11px] uppercase tracking-wider text-[#5a5a60]">
                                                    Compensation
                                                </div>
                                                <div className="mt-0.5 font-medium text-white">
                                                    {formatCompensation(
                                                        job.minSalary,
                                                        job.maxSalary,
                                                        job.salaryFrequency
                                                    )}
                                                </div>
                                                <span className="mt-1 inline-flex items-center rounded-full border border-[#232327] bg-[#1f1f1f] px-2.5 py-0.5 text-[11px] font-medium text-[#d4d4d8]">
                                                    {job.type}
                                                </span>
                                            </div>

                                            <div>
                                                <div className="text-[11px] uppercase tracking-wider text-[#5a5a60]">
                                                    Applicants
                                                </div>
                                                <div
                                                    className={`mt-0.5 inline-flex items-center gap-1 font-semibold ${
                                                        idx === 0
                                                            ? "text-[#c3c0ff]"
                                                            : "text-[#d4d4d8]"
                                                    }`}
                                                >
                                                    <Users
                                                        className="size-3.5"
                                                        aria-hidden="true"
                                                    />
                                                    {job.applicantsCount} Candidates
                                                </div>
                                            </div>

                                            <div>
                                                <div className="text-[11px] uppercase tracking-wider text-[#5a5a60]">
                                                    Deadline
                                                </div>
                                                <div className="mt-0.5 font-medium text-white">
                                                    {formatDeadline(job.deadline)}
                                                </div>
                                                <div className="text-[11px] text-[#5a5a60]">
                                                    {job.postedLabel}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between gap-2 pt-1">
                                            <button
                                                type="button"
                                                onClick={() => setEditingJob(job)}
                                                className="inline-flex h-8 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#5c53fe]/20 px-3 text-xs font-medium text-[#c3c0ff] transition-colors hover:bg-[#5c53fe]/30"
                                            >
                                                <SquarePen
                                                    className="size-3.5"
                                                    aria-hidden="true"
                                                />
                                                Update
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => handleDelete(job.id)}
                                                aria-label={`Delete ${job.title}`}
                                                className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg bg-[#1f1f1f] text-[#a0a0ab] transition-colors hover:bg-destructive/20 hover:text-destructive"
                                            >
                                                <Trash2 className="size-4" aria-hidden="true" />
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => handleToggleStatus(job.id)}
                                                aria-label={`Toggle status for ${job.title}`}
                                                className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg bg-[#1f1f1f] text-[#a1a4aa] transition-colors hover:text-white"
                                            >
                                                <MoreVertical
                                                    className="size-4"
                                                    aria-hidden="true"
                                                />
                                            </button>
                                        </div>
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
                            key={editingJob.id}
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
                                            className={fieldStyles}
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
                                                className={fieldStyles}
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
                                                    className="h-10 w-full rounded-xl border-[#232327] bg-[#1e1e21] px-3.5 text-sm text-white"
                                                >
                                                    <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {jobCategories.map((cat) => (
                                                        <SelectItem key={cat} value={cat}>
                                                            {cat}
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
                                                    className="h-10 w-full rounded-xl border-[#232327] bg-[#1e1e21] px-3.5 text-sm text-white"
                                                >
                                                    <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {jobTypes.map((jt) => (
                                                        <SelectItem key={jt} value={jt}>
                                                            {jt}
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
                                                className={`${fieldStyles} [color-scheme:dark]`}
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
                                            className="data-[size=default]:h-6 data-[size=default]:w-11 data-unchecked:bg-[#1f1f1f] data-checked:bg-brand [&_[data-slot=switch-thumb]]:size-5! [&_[data-slot=switch-thumb]]:bg-white!"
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
                                            className={fieldStyles}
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
                                                className={fieldStyles}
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
                                                className={fieldStyles}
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
                                                    className="h-10 w-full rounded-xl border-[#232327] bg-[#1e1e21] px-3 text-sm text-white"
                                                >
                                                    <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {salaryFrequencies.map((freq) => (
                                                        <SelectItem key={freq} value={freq}>
                                                            {freq}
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
                                            className="min-h-[88px] rounded-xl border-[#232327] bg-[#1e1e21] p-3.5 text-sm text-white placeholder:text-[#a0a0ab] focus-visible:border-brand/60"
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
                                            className="min-h-[88px] rounded-xl border-[#232327] bg-[#1e1e21] p-3.5 text-sm text-white placeholder:text-[#a0a0ab] focus-visible:border-brand/60"
                                        />
                                    </Field>
                                </FieldGroup>
                            </div>

                            <SheetFooter className="border-t border-[#232327] px-6 py-4 sm:flex-row sm:justify-end">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setEditingJob(null)}
                                    className="h-10 rounded-xl border-[#232327] bg-[#1f1f1f] px-4 text-sm text-white hover:bg-[#232327]"
                                >
                                    Cancel
                                </Button>
                                <Button
                                    type="submit"
                                    className="h-10 rounded-xl bg-brand px-5 text-sm font-medium text-white hover:bg-brand-hover"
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
