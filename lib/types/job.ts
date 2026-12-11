export type JobFormData = {
    title: string
    company: string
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
    status: "Active" | "Expired"
}