import type { JobPayload, ManagedJob } from "@/lib/types/job"

import { API_BASE_URL } from "./config"


export const getJobs = async (query = ""): Promise<ManagedJob[]> => {
    const res = await fetch(`${API_BASE_URL}/jobs${query ? `?${query}` : ""}`)

    if (!res.ok) {
        throw new Error("Failed to fetch jobs")
    }

    return res.json()
}

export const getJobById = async (jobId: string): Promise<ManagedJob | null> => {
    const res = await fetch(`${API_BASE_URL}/jobs/${jobId}`)
    return res.json()
}

export const createJob = async (data: JobPayload) => {
    const res = await fetch(`${API_BASE_URL}/jobs`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    })

    const result = await res.json()

    if (!res.ok) {
        throw new Error(result.message || "Failed to create job")
    }

    return result
}

export const deleteJob = async (jobId: string): Promise<{ deletedCount?: number }> => {
    const res = await fetch(`${API_BASE_URL}/jobs/${jobId}`, {
        method: "DELETE",
    })

    return res.json()
}