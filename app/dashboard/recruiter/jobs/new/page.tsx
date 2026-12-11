
"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
    ArrowRight,
    Building2,
    Calendar,
    ChevronRight,
    DollarSign,
    Laptop,
    MapPin,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel, FieldTitle } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"

import { createJob } from "@/lib/actions/jobs"
import type { JobFormData } from "@/lib/types/job"
import { toast } from "@/components/ui/toast"
import { useRouter } from "next/navigation"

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

const fieldStyles =
    "h-11 rounded-xl border-transparent bg-[#1e1e21] px-4 text-sm text-white placeholder:text-[#a0a0ab] focus-visible:border-brand/50 dark:bg-[#1e1e21]"

const iconFieldStyles = `${fieldStyles} pl-11`

function FormSection({
    step,
    title,
    children,
}: {
    step: number
    title: string
    children: React.ReactNode
}) {
    return (
        <section className="rounded-2xl bg-[#151516] p-6">
            <h2 className="flex items-center gap-2 text-base font-medium text-white">
                <span className="size-2 rounded-full bg-brand" aria-hidden="true" />
                {step}. {title}
            </h2>
            <div className="mt-5">{children}</div>
        </section>
    )
}

export default function NewJobPage() {
    const [isPending, setIsPending] = useState(false)
    const [message, setMessage] = useState("")
    const [status, setStatus] = useState<"success" | "error" | "idle">("idle")
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const formElement = e.currentTarget

        try {
            setIsPending(true)
            setMessage("")
            setStatus("idle")

            // Step 1: Collect all form data
            const formData = new FormData(formElement)

            // Step 2: Create job data object
            const jobData: JobFormData = {
                title: String(formData.get("title") ?? "").trim(),

                company: String(formData.get("company") ?? "").trim(),

                category: String(formData.get("category") ?? ""),

                type: String(formData.get("type") ?? ""),

                isRemote: formData.get("isRemote") === "on",

                location: String(formData.get("location") ?? "").trim(),

                deadline: String(formData.get("deadline") || "") || null,

                minSalary: Number(formData.get("minSalary") || 0),

                maxSalary: Number(formData.get("maxSalary") || 0),

                salaryFrequency: String(
                    formData.get("salaryFrequency") || "per hour"
                ),

                responsibilities: String(
                    formData.get("responsibilities") ?? ""
                ).trim(),

                requirements: String(
                    formData.get("requirements") ?? ""
                ).trim(),
                status: "Active",
            }

            // Step 3: Check collected form data
            console.log("Job Data:", jobData)

            // Step 4: Send data to backend API
            const result = await createJob(jobData)

            console.log("CreateJob result:", result)

            // Step 5: Show success message
            setStatus("success")
            setMessage(result.message || "Job published successfully.")

            if (result.insertedId) {
                toast.add({
                    title: "Job Created",
                    description: "The job has been successfully created.",
                })
                router.push('/dashboard/recruiter/jobs')
            }

            // Step 6: Reset form after successful submission
            formElement.reset()

        } catch (error) {
            console.error("Create Job Error:", error)

            setStatus("error")

            setMessage(
                error instanceof Error
                    ? error.message
                    : "Could not publish the job. Please try again."
            )
        } finally {
            setIsPending(false)
        }

    }

    return (
        <div className="mx-auto w-full max-w-[1128px] px-6 py-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div>
                    <nav
                        aria-label="Breadcrumb"
                        className="flex items-center gap-2 text-xs text-[#a0a0ab]"
                    >
                        <Link
                            href="/dashboard/recruiter/jobs"
                            className="transition-colors hover:text-white"
                        >
                            Manage Jobs
                        </Link>
                        <ChevronRight className="size-3 text-[#5a5a60]" aria-hidden="true" />
                        <span className="text-[#c3c0ff]">Create New Listing</span>
                    </nav>

                    <h1 className="mt-1 text-[32px] leading-tight font-medium text-white">
                        Post a New Job
                    </h1>

                    <p className="mt-1 max-w-2xl text-[13px] text-[#a0a0ab]">
                        Fill in the position specifications to attract qualified talent
                        across our network.
                    </p>
                </div>
            </div>

            {status !== "idle" && (
                <div
                    role={status === "error" ? "alert" : "status"}
                    aria-live="polite"
                    className={
                        status === "error"
                            ? "mt-5 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
                            : "mt-5 rounded-xl border border-brand/30 bg-brand/10 px-4 py-3 text-sm text-white"
                    }
                >
                    {message}
                </div>
            )}

            <form
                id="new-job-form"
                onSubmit={handleSubmit}
                className="mt-6 flex flex-col gap-6"
            >
                <FormSection step={1} title="Basic Information">
                    <FieldGroup className="gap-4">
                        <Field className="gap-1">
                            <FieldLabel htmlFor="title">Job Title *</FieldLabel>
                            <Input
                                id="title"
                                name="title"
                                required
                                placeholder="e.g. Frontend Developer"
                                className={fieldStyles}
                            />
                        </Field>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <Field className="gap-1">
                                <FieldLabel htmlFor="company">Company Name *</FieldLabel>
                                <div className="relative">
                                    <Building2
                                        className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-[#a0a0ab]"
                                        aria-hidden="true"
                                    />
                                    <Input
                                        id="company"
                                        name="company"
                                        required
                                        placeholder="Your company name"
                                        className={iconFieldStyles}
                                    />
                                </div>
                            </Field>

                            <Field className="gap-1">
                                <FieldLabel htmlFor="category">Job Category *</FieldLabel>
                                <Select name="category" required>
                                    <SelectTrigger
                                        id="category"
                                        className="h-11 w-full rounded-xl border-transparent bg-[#1e1e21] px-4 text-sm text-white data-placeholder:text-[#a0a0ab] dark:bg-[#1e1e21] dark:hover:bg-[#232327]"
                                    >
                                        <SelectValue placeholder="Select category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {jobCategories.map((category) => (
                                            <SelectItem key={category} value={category}>
                                                {category}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </Field>
                        </div>

                        <Field className="gap-1">
                            <FieldTitle>Job Type *</FieldTitle>
                            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                                {jobTypes.map((type) => (
                                    <label key={type} className="relative">
                                        <input
                                            type="radio"
                                            name="type"
                                            value={type}
                                            defaultChecked={type === "Full-time"}
                                            className="peer sr-only"
                                        />
                                        <span className="flex h-11 cursor-pointer items-center justify-center rounded-xl bg-[#1e1e21] text-sm text-[#a0a0ab] transition-colors hover:bg-[#232327] peer-checked:bg-[#232327] peer-checked:font-medium peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-brand/50">
                                            {type}
                                        </span>
                                    </label>
                                ))}
                            </div>
                        </Field>
                    </FieldGroup>
                </FormSection>

                <FormSection step={2} title="Location, Compensation & Timeline">
                    <FieldGroup className="gap-4">
                        <div className="flex items-center justify-between gap-4 rounded-xl bg-[#1e1e21] px-3 py-3">
                            <div className="flex items-center gap-3">
                                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#232327]">
                                    <Laptop
                                        className="size-4 text-[#a0a0ab]"
                                        aria-hidden="true"
                                    />
                                </span>
                                <span>
                                    <span className="block text-sm font-medium text-white">
                                        Remote Work Allowed
                                    </span>
                                    <span className="block text-xs text-[#a0a0ab]">
                                        Enable worldwide or distributed candidate applications
                                    </span>
                                </span>
                            </div>
                            <Switch
                                id="isRemote"
                                name="isRemote"
                                aria-label="Remote work allowed"
                                className="data-[size=default]:h-6 data-[size=default]:w-11 data-unchecked:bg-[#1f1f1f] data-checked:bg-brand [&_[data-slot=switch-thumb]]:size-5! [&_[data-slot=switch-thumb]]:bg-white!"
                            />
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <Field className="gap-1">
                                <div className="flex items-center justify-between">
                                    <FieldLabel htmlFor="location">Job Location *</FieldLabel>
                                    <span className="rounded-md bg-[#232327] px-2 py-0.5 text-[10px] font-medium tracking-wide text-[#a0a0ab]">
                                        Required
                                    </span>
                                </div>
                                <div className="relative">
                                    <MapPin
                                        className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-[#a0a0ab]"
                                        aria-hidden="true"
                                    />
                                    <Input
                                        id="location"
                                        name="location"
                                        required
                                        placeholder="New York, USA"
                                        className={iconFieldStyles}
                                    />
                                </div>
                            </Field>

                            <Field className="gap-1">
                                <FieldLabel htmlFor="deadline">Application Deadline</FieldLabel>
                                <div className="relative">
                                    <Calendar
                                        className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-[#a0a0ab]"
                                        aria-hidden="true"
                                    />
                                    <Input
                                        id="deadline"
                                        name="deadline"
                                        type="date"
                                        className={`${iconFieldStyles} [color-scheme:dark]`}
                                    />
                                </div>
                            </Field>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            <Field className="gap-1">
                                <FieldLabel htmlFor="minSalary">Min Salary / Rate</FieldLabel>
                                <div className="relative">
                                    <DollarSign
                                        className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-[#a0a0ab]"
                                        aria-hidden="true"
                                    />
                                    <Input
                                        id="minSalary"
                                        name="minSalary"
                                        type="number"
                                        min="0"
                                        placeholder="0"
                                        className={iconFieldStyles}
                                    />
                                </div>
                            </Field>

                            <Field className="gap-1">
                                <FieldLabel htmlFor="maxSalary">Max Salary / Rate</FieldLabel>
                                <div className="relative">
                                    <DollarSign
                                        className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-[#a0a0ab]"
                                        aria-hidden="true"
                                    />
                                    <Input
                                        id="maxSalary"
                                        name="maxSalary"
                                        type="number"
                                        min="0"
                                        placeholder="0"
                                        className={iconFieldStyles}
                                    />
                                </div>
                            </Field>

                            <Field className="gap-1">
                                <FieldLabel htmlFor="salaryFrequency">Frequency</FieldLabel>
                                <Select
                                    name="salaryFrequency"
                                    defaultValue="per hour"
                                    required
                                >
                                    <SelectTrigger
                                        id="salaryFrequency"
                                        className="h-11 w-full rounded-xl border-transparent bg-[#1e1e21] px-4 text-sm text-white dark:bg-[#1e1e21] dark:hover:bg-[#232327]"
                                    >
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {salaryFrequencies.map((frequency) => (
                                            <SelectItem key={frequency} value={frequency}>
                                                {frequency}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </Field>
                        </div>
                    </FieldGroup>
                </FormSection>

                <FormSection step={3} title="Responsibilities & Requirements">
                    <FieldGroup className="gap-4">
                        <Field className="gap-1">
                            <FieldLabel htmlFor="responsibilities">
                                Key Responsibilities *
                            </FieldLabel>
                            <Textarea
                                id="responsibilities"
                                name="responsibilities"
                                required
                                placeholder="Describe the day-to-day responsibilities for this role..."
                                className="min-h-[98px] rounded-xl border-transparent bg-[#1e1e21] p-4 text-sm text-white placeholder:text-[#a0a0ab] focus-visible:border-brand/50 dark:bg-[#1e1e21]"
                            />
                        </Field>

                        <Field className="gap-1">
                            <FieldLabel htmlFor="requirements">
                                Qualifications & Requirements *
                            </FieldLabel>
                            <Textarea
                                id="requirements"
                                name="requirements"
                                required
                                placeholder="List the qualifications and requirements for this role..."
                                className="min-h-[98px] rounded-xl border-transparent bg-[#1e1e21] p-4 text-sm text-white placeholder:text-[#a0a0ab] focus-visible:border-brand/50 dark:bg-[#1e1e21]"
                            />
                        </Field>
                    </FieldGroup>
                </FormSection>

                <section>
                    <Button
                        type="submit"
                        form="new-job-form"
                        disabled={isPending}
                        className="h-11 shrink-0 rounded-xl bg-brand px-6 text-sm font-medium text-white hover:bg-brand-hover"
                    >
                        {isPending ? "Publishing..." : "Publish Job"}
                        <ArrowRight className="size-4" aria-hidden="true" />
                    </Button>
                </section>
            </form>
        </div>
    )
}
