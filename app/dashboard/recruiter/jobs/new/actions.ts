"use server"

import { headers } from "next/headers"

import { auth } from "@/lib/auth"
import { getDb } from "@/lib/db"

export type JobFormState = {
    status: "idle" | "success" | "error"
    message?: string
    submittedAt?: number
}

const requiredFields: Array<[string, string]> = [
    ["title", "Job title"],
    ["company", "Company name"],
    ["category", "Job category"],
    ["type", "Job type"],
    ["location", "Job location"],
    ["responsibilities", "Key responsibilities"],
    ["requirements", "Qualifications & requirements"],
]

export async function createJob(
    _previousState: JobFormState,
    formData: FormData
): Promise<JobFormState> {

    console.log(formData);

    const value = (key: string) => String(formData.get(key) ?? "").trim()

    for (const [key, label] of requiredFields) {
        if (!value(key)) {
            return { status: "error", message: `${label} is required.` }
        }
    }

    const session = await auth.api.getSession({ headers: await headers() })
    const minSalary = Number(value("minSalary") || 0)
    const maxSalary = Number(value("maxSalary") || 0)

    try {
        const db = await getDb()

        await db.collection("jobs").insertOne({
            title: value("title"),
            company: value("company"),
            category: value("category"),
            type: value("type"),
            isRemote: formData.get("isRemote") === "on",
            location: value("location"),
            deadline: value("deadline") || null,
            minSalary: Number.isFinite(minSalary) ? minSalary : 0,
            maxSalary: Number.isFinite(maxSalary) ? maxSalary : 0,
            salaryFrequency: value("salaryFrequency") || "per hour",
            responsibilities: value("responsibilities"),
            requirements: value("requirements"),
            status: "active",
            recruiterId: session?.user?.id ?? null,
            createdAt: new Date(),
        })
    } catch {
        return {
            status: "error",
            message: "Could not publish the job. Please try again.",
        }
    }

    return {
        status: "success",
        message: "Job published successfully.",
        submittedAt: Date.now(),
    }
}
