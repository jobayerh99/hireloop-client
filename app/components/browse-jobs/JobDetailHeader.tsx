"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { BadgeCheck, Bookmark, Clock } from "lucide-react"

import { useSession } from "@/lib/auth-client"
import { applyToAJob, getApplicationsCount } from "@/lib/actions/applications"
import { getCompanyInitials } from "@/lib/jobs/format"
import { browseSurface } from "@/lib/styles"
import type { JobApplicationPayload } from "@/lib/types/application"
import type { ManagedJob } from "@/lib/types/job"
import { cn } from "@/lib/utils"
import { toast } from "@/components/ui/toast"
import { getUserPremiumById } from "@/lib/api/users"

type JobDetailHeaderProps = {
    job: ManagedJob
}

export function JobDetailHeader({ job }: JobDetailHeaderProps) {
    const isActive = job.status === "Active"
    const StatusIcon = isActive ? BadgeCheck : Clock

    const { data: session } = useSession()
    const user = session?.user
    const router = useRouter()

    const [isApplying, setIsApplying] = useState(false)
    const [applyError, setApplyError] = useState<string | null>(null)

    const handleApplyNow = async () => {
        if (!user) {
            router.push(`/sign-in?redirectTo=/browse-jobs/${job._id}`)
            return
        }

        if (user.role !== "seeker") {
            setApplyError("Only job seeker accounts can apply to jobs.")
            return
        }
        else if (user.role === 'seeker') {

            // is premium user

            const premiumResult = await getUserPremiumById(user.id)
            console.log(premiumResult);

            // number of jobs applied by the user

            const countResult = await getApplicationsCount(`applicantId=${user.id}`)

            // less more than 10 and not premium user
            if (!premiumResult.premium && countResult.count >= 2) {
                // redirect to the payment page
                router.push('/payment')
                return
            } else {
                const application: JobApplicationPayload = {
                    jobId: job._id,
                    jobTitle: job.title,
                    companyName: job.company,
                    category: job.category,
                    jobType: job.type,
                    isRemote: job.isRemote,
                    location: job.location,
                    userId: user.id,
                    applicantName: user.name ?? "",
                    email: user.email,
                    status: "Applied",
                    appliedAt: new Date().toISOString(),
                    archived: false,
                }

                setIsApplying(true)
                setApplyError(null)

                try {
                    const result = await applyToAJob(application)

                    if (result.insertedId) {
                        toast.add({
                            title: "Application Submited",
                            description: "Your application has been submitted successfully." 
                        })
                        router.push("/browse-jobs")
                        return
                    }

                    setApplyError("Could not submit your application. Please try again.")
                } catch (error) {
                    console.error("Failed to submit application:", error)
                    setApplyError("Could not submit your application. Please try again.")
                } finally {
                    setIsApplying(false)
                }
            }


        }
    }

    return (
        <header
            className={cn(
                "flex flex-col gap-6 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between",
                browseSurface
            )}
        >
            <div className="flex items-center gap-5">
                <div className="flex size-16 shrink-0 items-center justify-center rounded-xl border border-white/[0.07] bg-[#1a1a1f] text-xl font-semibold text-[#c3c0ff] sm:size-20 sm:text-2xl">
                    {getCompanyInitials(job.company)}
                </div>

                <div className="min-w-0">
                    <h1 className="text-2xl leading-tight font-semibold text-[#ededef] sm:text-[32px]">
                        {job.title}
                    </h1>

                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="text-base font-semibold text-[#a0a0ab] sm:text-[22px]">
                            {job.company}
                        </span>
                        <span
                            className="hidden size-1 rounded-full bg-[#8e9192] sm:block"
                            aria-hidden="true"
                        />
                        <span
                            className={cn(
                                "inline-flex items-center gap-1.5 text-[13px] font-semibold sm:text-base",
                                isActive ? "text-[#22c55e]" : "text-[#a0a0ab]"
                            )}
                        >
                            <StatusIcon className="size-4" aria-hidden="true" />
                            {isActive ? "Actively hiring" : "Position closed"}
                        </span>
                    </div>
                </div>
            </div>

            <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        aria-label={`Save ${job.title}`}
                        className="inline-flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/[0.07] bg-[#222228] text-[#8e9192] transition-colors hover:text-white"
                    >
                        <Bookmark className="size-4" aria-hidden="true" />
                    </button>

                    <button
                        onClick={handleApplyNow}
                        type="button"
                        disabled={!isActive || isApplying}
                        className="h-12 flex-1 cursor-pointer rounded-lg bg-white px-5 text-base font-semibold text-[#0b0b0c] transition-colors hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-60 lg:flex-none"
                    >
                        {!isActive
                            ? "Applications Closed"
                            : isApplying
                                ? "Applying..."
                                : "Apply Now"}
                    </button>
                </div>

                {applyError && (
                    <p
                        role="alert"
                        className="text-right text-xs font-medium text-[#ef4444]"
                    >
                        {applyError}
                    </p>
                )}
            </div>
        </header>
    )
}
