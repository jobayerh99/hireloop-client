import { JOB_CATEGORIES, JOB_TYPES } from "./constants"
import type { JobFilterGroup, ManagedJob } from "@/lib/types/job"

export function buildJobFilterGroups(jobs: ManagedJob[]): JobFilterGroup[] {
    const countWhere = (predicate: (job: ManagedJob) => boolean) =>
        jobs.filter(predicate).length

    return [
        {
            id: "type",
            title: "Job Type",
            selection: "single",
            options: JOB_TYPES.map((type) => ({
                label: type,
                value: type,
                count: countWhere((job) => job.type === type),
            })),
        },
        {
            id: "work-setup",
            title: "Work Setup",
            selection: "multiple",
            options: [
                {
                    label: "Remote",
                    value: "remote",
                    count: countWhere((job) => job.isRemote),
                },
                {
                    label: "On-site",
                    value: "on-site",
                    count: countWhere((job) => !job.isRemote),
                },
            ],
        },
        {
            id: "category",
            title: "Category",
            selection: "single",
            options: JOB_CATEGORIES.map((category) => ({
                label: category,
                value: category,
                count: countWhere((job) => job.category === category),
            })),
        },
    ]
}
