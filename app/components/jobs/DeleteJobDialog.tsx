"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Trash2Icon } from "lucide-react"

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogMedia,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"
import { deleteJob } from "@/lib/actions/jobs"
import { iconButton } from "@/lib/styles"
import type { ManagedJob } from "@/lib/types/job"
import { cn } from "@/lib/utils"

type DeleteJobDialogProps = {
    job: ManagedJob
    onDeleted?: () => void
    triggerClassName?: string
}

export function DeleteJobDialog({
    job,
    onDeleted,
    triggerClassName,
}: DeleteJobDialogProps) {
    const [open, setOpen] = useState(false)
    const router = useRouter()

    const handleDelete = async () => {
        const res = await deleteJob(job._id)

        if (res.deletedCount) {
            setOpen(false)
            toast.add({
                title: "Job Deleted",
                description: "This job has been permanently deleted.",
            })
            onDeleted?.()
            router.refresh()
        }
    }

    return (
        <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogTrigger
                render={
                    <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Delete ${job.title}`}
                        className={cn(iconButton, triggerClassName)}
                    >
                        <Trash2Icon className="size-4" />
                    </Button>
                }
            />
            <AlertDialogContent size="sm">
                <AlertDialogHeader>
                    <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
                        <Trash2Icon />
                    </AlertDialogMedia>
                    <AlertDialogTitle>Delete job?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This will permanently delete this job post. This action
                        cannot be undone.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel variant="outline">Cancel</AlertDialogCancel>
                    <AlertDialogAction variant="destructive" onClick={handleDelete}>
                        Delete
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}
