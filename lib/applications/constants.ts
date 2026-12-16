import type { ApplicationStatus } from "@/lib/types/application"

/** Canonical order used by recruiter status pickers and filters. */
export const APPLICATION_STATUSES = [
    "Applied",
    "Review",
    "Shortlisted",
    "Interview",
    "Offered",
    "Rejected",
] as const satisfies readonly ApplicationStatus[]
