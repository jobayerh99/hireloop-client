import type {
    JobApplication,
    JobApplicationPayload,
} from "@/lib/types/application"


const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000"

export type ApplyToJobResult = {
    acknowledged: boolean
    insertedId: string
}

export const getApplications = async (
    query = ""
): Promise<JobApplication[]> => {
    const res = await fetch(`${BASE_URL}/applications?${query}`)
    return res.json()
}

export const getApplicationsCount = async (query = ""): Promise<{count: number}> => {
    const res = await fetch(`${BASE_URL}/applications/count?${query}`)
    return res.json()
}

export const updateApplicationStatus = async (id: string, data: {status: string}) => {
    const response = await fetch(`${BASE_URL}/applications/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
    return response.json()
}

export async function applyToAJob(
    data: JobApplicationPayload
): Promise<ApplyToJobResult> {
    const response = await fetch(`${BASE_URL}/applications`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    })

    if (!response.ok) {
        throw new Error("Failed to submit application")
    }

    return response.json()
}
