"use client"

import { MoreVertical, SquarePen } from "lucide-react"

import { cn } from "@/lib/utils"
import { iconButton, updateButton } from "@/lib/styles"
import type { ManagedJob } from "@/lib/types/job"

import { DeleteJobDialog } from "./DeleteJobDialog"

type JobActionsProps = {
    job: ManagedJob
    onEdit: () => void
    onToggleStatus: () => void
    onDelete?: (id: string) => void
    layout?: "inline" | "bar"
}

export function JobActions({
    job,
    onEdit,
    onToggleStatus,
    onDelete,
    layout = "inline",
}: JobActionsProps) {
    const isActive = job.status === "Active"

    return (
        <div
            className={cn(
                layout === "inline"
                    ? "inline-flex items-center justify-end gap-1.5"
                    : "flex items-center justify-between gap-2 pt-1"
            )}
        >
            <button
                type="button"
                onClick={onEdit}
                className={cn(
                    updateButton,
                    layout === "bar" && "flex-1 justify-center"
                )}
            >
                <SquarePen className="size-3.5" aria-hidden="true" />
                Update
            </button>

            <DeleteJobDialog
                job={job}
                onDeleted={() => onDelete?.(job._id)}
                triggerClassName={layout === "bar" ? "bg-[#1f1f1f]" : undefined}
            />

            <button
                type="button"
                onClick={onToggleStatus}
                aria-label={`Toggle status for ${job.title}`}
                title={isActive ? "Mark as Expired" : "Re-activate listing"}
                className={cn(iconButton, layout === "bar" && "bg-[#1f1f1f]")}
            >
                <MoreVertical className="size-4" aria-hidden="true" />
            </button>
        </div>
    )
}
