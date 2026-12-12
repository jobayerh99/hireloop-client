import type { JobPayload } from "@/lib/types/job"

import { API_BASE_URL } from "@/lib/api/config"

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
