export type ApplicationStatus =
    | "Applied"
    | "Review"
    | "Shortlisted"
    | "Interview"
    | "Offered"
    | "Rejected"

/**
 * Fields saved for each job application.
 * Shaped around what the seeker "My Applications" page renders, plus the
 * job/applicant references needed to identify and open the application.
 */
export type JobApplicationPayload = {
    jobId: string
    jobTitle: string
    companyName: string
    category: string
    jobType: string
    isRemote: boolean
    location: string
    userId: string
    applicantName: string
    email: string
    status: ApplicationStatus
    appliedAt: string
    archived: boolean
}

/** An application as returned by the applications API. */
export type JobApplication = JobApplicationPayload & {
    _id: string
}
