import { Suspense, type ComponentProps } from "react"
import { connection } from "next/server"

import { ApplicationsView } from "@/app/components/applications/ApplicationsView"
import { browseSurface } from "@/lib/styles"
import { cn } from "@/lib/utils"
import { getApplications } from "@/lib/actions/applications"
import { auth } from "@/lib/auth"
import { headers } from "next/headers"

function ApplicationsSkeleton() {
    return (
        <div className="mx-auto w-full max-w-[1184px] space-y-6 px-4 py-6 sm:px-8">
            <div className="space-y-2">
                <div className="h-7 w-48 animate-pulse rounded bg-white/5" />
                <div className="h-4 w-80 max-w-full animate-pulse rounded bg-white/5" />
            </div>

            <div className="grid grid-cols-2 gap-4 xl:grid-cols-4 xl:gap-6">
                {Array.from({ length: 4 }).map((_, index) => (
                    <div
                        key={index}
                        className={cn(
                            "h-[86px] animate-pulse",
                            browseSurface
                        )}
                    />
                ))}
            </div>

            <div className={cn("h-[430px] animate-pulse", browseSurface)} />
        </div>
    )
}

async function ApplicationsContent() {
    await connection()

    const session = await auth.api.getSession({
        headers: await headers()
    })

    const applications = await getApplications(`applicantId=${session?.user.id}`)
    const now = new Date()

    return (
        <ApplicationsView
            applications={
                applications as unknown as ComponentProps<
                    typeof ApplicationsView
                >["applications"]
            }
            now={now.getTime()}
        />
    )
}

const ApplicationPage = () => {
    return (
        <Suspense fallback={<ApplicationsSkeleton />}>
            <ApplicationsContent />
        </Suspense>
    )
}

export default ApplicationPage
