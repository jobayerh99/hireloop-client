import type { ManagedJob } from "@/lib/types/job"

import { API_BASE_URL } from "./config"

export const getJobs = async (): Promise<ManagedJob[]> => {
    const res = await fetch(`${API_BASE_URL}/jobs`)

    if (!res.ok) {
        throw new Error("Failed to fetch jobs")
    }

    return res.json()
}
