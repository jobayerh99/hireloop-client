export type JobStatus = "Active" | "Expired"

/** Fields collected by the create/edit job forms. */
export type JobFormData = {
    title: string
    company: string
    companyId?: string
    recruiterId: string
    category: string
    type: string
    isRemote: boolean
    location: string
    deadline: string | null
    minSalary: number
    maxSalary: number
    salaryFrequency: string
    responsibilities: string
    requirements: string
}

/** Payload sent to the API when creating a job. */
export type JobPayload = JobFormData & {
    status: JobStatus
}

/** A job as returned by the jobs API and rendered in the manage table. */
export type ManagedJob = JobFormData & {
    _id: string
    status: JobStatus
    applicantsCount: number
    postedLabel: string
}

export type JobFilterOption = {
    label: string
    value: string
    count: number
}

export type JobFilterGroup = {
    id: string
    title: string
    /** Single groups render radio inputs; multiple groups render checkboxes. */
    selection: "single" | "multiple"
    options: JobFilterOption[]
}
