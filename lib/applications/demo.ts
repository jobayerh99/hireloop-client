import type { ApplicationStatus, JobApplication } from "@/lib/types/application"

/**
 * Temporary demo rows for the My Applications page.
 * Replace with the applications API once the seeker data is wired up.
 */

const applicant = {
    userId: "demo-seeker",
    applicantName: "Alex Morgan",
    email: "alex.morgan@example.com",
}

type DemoApplication = {
    _id: string
    jobId: string
    jobTitle: string
    companyName: string
    category: string
    jobType: string
    isRemote: boolean
    location: string
    status: ApplicationStatus
    hoursAgo: number
    archived?: boolean
}

const rows: DemoApplication[] = [
    {
        _id: "app-1",
        jobId: "6b1b6a7325dfa46679ce3a9a",
        jobTitle: "Frontend Developer",
        companyName: "TechNova Solutions",
        category: "Engineering & Tech",
        jobType: "Full-time",
        isRemote: true,
        location: "Remote",
        status: "Applied",
        hoursAgo: 2,
    },
    {
        _id: "app-2",
        jobId: "6b1b4b2f25dfa46679ce3a93",
        jobTitle: "Senior Product Designer",
        companyName: "HirePulse Labs",
        category: "Design",
        jobType: "Full-time",
        isRemote: false,
        location: "London, UK (Hybrid)",
        status: "Review",
        hoursAgo: 26,
    },
    {
        _id: "app-3",
        jobId: "6b1b6a7325dfa46679ce3aa0",
        jobTitle: "Data Analyst",
        companyName: "Insight Analytics",
        category: "Data & Analytics",
        jobType: "Full-time",
        isRemote: true,
        location: "Remote",
        status: "Shortlisted",
        hoursAgo: 72,
    },
    {
        _id: "app-4",
        jobId: "6b1b4b2f25dfa46679ce3a95",
        jobTitle: "Product Marketing Lead",
        companyName: "HirePulse Network",
        category: "Marketing",
        jobType: "Full-time",
        isRemote: true,
        location: "EU/US",
        status: "Rejected",
        hoursAgo: 160,
    },
    {
        _id: "app-5",
        jobId: "6b1b6a7325dfa46679ce3aac",
        jobTitle: "Machine Learning Engineer",
        companyName: "NeuralWorks AI",
        category: "Data & Analytics",
        jobType: "Full-time",
        isRemote: true,
        location: "Remote",
        status: "Offered",
        hoursAgo: 240,
    },
    {
        _id: "app-6",
        jobId: "6b1b6a7325dfa46679ce3a9f",
        jobTitle: "Digital Marketing Executive",
        companyName: "GrowthPilot",
        category: "Marketing",
        jobType: "Full-time",
        isRemote: false,
        location: "Chattogram, Bangladesh",
        status: "Applied",
        hoursAgo: 336,
    },
    {
        _id: "app-7",
        jobId: "6b1b4b2f25dfa46679ce3a94",
        jobTitle: "DevOps Specialist",
        companyName: "HirePulse Platform",
        category: "Operations",
        jobType: "Full-time",
        isRemote: false,
        location: "Berlin, Germany",
        status: "Interview",
        hoursAgo: 480,
    },
    {
        _id: "app-8",
        jobId: "6b1b6a7325dfa46679ce3a9e",
        jobTitle: "Product Manager",
        companyName: "NextWave Digital",
        category: "Product",
        jobType: "Full-time",
        isRemote: false,
        location: "Dhaka, Bangladesh",
        status: "Review",
        hoursAgo: 600,
    },
    {
        _id: "app-9",
        jobId: "6b1b6a7325dfa46679ce3a9b",
        jobTitle: "Backend Developer",
        companyName: "CloudBridge Technologies",
        category: "Engineering & Tech",
        jobType: "Full-time",
        isRemote: false,
        location: "Dhaka, Bangladesh",
        status: "Shortlisted",
        hoursAgo: 720,
    },
    {
        _id: "app-10",
        jobId: "6b1b6a7325dfa46679ce3aa9",
        jobTitle: "Customer Support Specialist",
        companyName: "HelpDesk Pro",
        category: "Customer Support",
        jobType: "Full-time",
        isRemote: true,
        location: "Remote",
        status: "Applied",
        hoursAgo: 840,
    },
    {
        _id: "app-11",
        jobId: "6b1b6a7325dfa46679ce3a9d",
        jobTitle: "UI/UX Designer",
        companyName: "DesignSphere",
        category: "Design",
        jobType: "Part-time",
        isRemote: true,
        location: "Remote",
        status: "Rejected",
        hoursAgo: 960,
        archived: true,
    },
    {
        _id: "app-12",
        jobId: "6b1b6a7325dfa46679ce3aa8",
        jobTitle: "Cybersecurity Analyst",
        companyName: "SecureNet Systems",
        category: "Engineering & Tech",
        jobType: "Full-time",
        isRemote: false,
        location: "Dhaka, Bangladesh",
        status: "Rejected",
        hoursAgo: 1200,
        archived: true,
    },
]

export function createDemoApplications() {
    const now = Date.now()
    const toAppliedAt = (hours: number) =>
        new Date(now - hours * 60 * 60 * 1000).toISOString()

    const applications: JobApplication[] = rows.map(
        ({ hoursAgo, archived = false, ...row }) => ({
            ...applicant,
            ...row,
            appliedAt: toAppliedAt(hoursAgo),
            archived,
        })
    )

    return { now, applications }
}
