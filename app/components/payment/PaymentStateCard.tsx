import Link from "next/link"
import { ArrowLeft, TriangleAlert } from "lucide-react"

import { cn } from "@/lib/utils"

type PaymentStateCardProps = {
    tone?: "warning" | "error"
    title: string
    description: string
    actionLabel?: string
    actionHref?: string
}

const toneStyles = {
    warning: {
        icon: "bg-amber-500/15 text-amber-400 ring-amber-400/25",
    },
    error: {
        icon: "bg-red-500/15 text-red-400 ring-red-400/25",
    },
} as const

export function PaymentStateCard({
    tone = "warning",
    title,
    description,
    actionLabel = "Back to checkout",
    actionHref = "/payment",
}: PaymentStateCardProps) {
    const styles = toneStyles[tone]

    return (
        <section className="relative overflow-hidden rounded-3xl border border-white/[0.07] bg-[#141418] px-6 py-10 text-center shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] sm:px-10">
            <span
                className={cn(
                    "mx-auto flex size-14 items-center justify-center rounded-full ring-1",
                    styles.icon
                )}
            >
                <TriangleAlert className="size-7" aria-hidden="true" />
            </span>

            <h1 className="mt-5 text-[20px] leading-7 font-semibold text-[#ededef]">
                {title}
            </h1>

            <p className="mx-auto mt-2 max-w-sm text-[13px] leading-6 text-[#a0a0ab]">
                {description}
            </p>

            <Link
                href={actionHref}
                className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-white px-5 text-[13px] font-semibold text-[#0b0b0c] transition-colors outline-none hover:bg-white/90 focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#141418]"
            >
                <ArrowLeft className="size-4" aria-hidden="true" />
                {actionLabel}
            </Link>

        </section>
    )
}
