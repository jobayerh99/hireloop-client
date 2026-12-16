"use client"

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

import { APPLICATION_STATUSES } from "@/lib/applications/constants"
import type { ApplicationStatus } from "@/lib/types/application"
import { cn } from "@/lib/utils"

type ApplicationStatusSelectProps = {
    value: ApplicationStatus
    onChange: (status: ApplicationStatus) => void
    applicantName: string
    className?: string
}

/** Compact status picker used by recruiters in the applications table. */
export function ApplicationStatusSelect({
    value,
    onChange,
    applicantName,
    className,
}: ApplicationStatusSelectProps) {
    return (
        <Select
            value={value}
            onValueChange={(next) => onChange(next as ApplicationStatus)}
        >
            <SelectTrigger
                size="sm"
                aria-label={`Update status for ${applicantName}`}
                className={cn(
                    "h-8 w-[132px] rounded-lg border-white/10 bg-[#1e1e21] px-2.5 text-[12px] text-[#ededef] dark:bg-[#1e1e21] dark:hover:bg-[#232327]",
                    className
                )}
            >
                <SelectValue />
            </SelectTrigger>

            <SelectContent className="border border-white/10 bg-[#1e1e21] text-[#ededef]">
                {APPLICATION_STATUSES.map((status) => (
                    <SelectItem
                        key={status}
                        value={status}
                        className="text-[12px] focus:bg-white/10 focus:text-white"
                    >
                        {status}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    )
}
