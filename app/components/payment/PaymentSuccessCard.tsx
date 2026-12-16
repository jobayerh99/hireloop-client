import Link from "next/link"
import { ArrowRight, Check, ShieldCheck } from "lucide-react"

import { CopyButton } from "./CopyButton"
import { formatPaymentDate } from "@/lib/payments/format"

type PaymentSuccessCardProps = {
    sessionId: string
    transactionId: string | null
    amountLabel: string
    email: string | null
    paidAt: number
}

export function PaymentSuccessCard({
    sessionId,
    transactionId,
    amountLabel,
    email,
    paidAt,
}: PaymentSuccessCardProps) {
    return (
        <section
            aria-labelledby="payment-success-heading"
            className="relative overflow-hidden rounded-3xl border border-white/[0.07] bg-[#141418] px-6 py-8 text-center shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] sm:px-10 sm:py-10"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[408px] -translate-x-1/2 rounded-full bg-[#3b82f6]/20 blur-[60px]"
            />

            <div className="relative">
                <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-emerald-500/20 shadow-[0_0_40px_rgba(16,185,129,0.25)] ring-1 ring-emerald-400/30">
                    <Check
                        className="size-8 text-emerald-400"
                        strokeWidth={3}
                        aria-hidden="true"
                    />
                </span>

                <span className="mt-5 inline-flex h-7 items-center rounded-full border border-[#3b82f6]/30 bg-[#3b82f6]/10 px-3 text-[11px] font-medium tracking-[0.06em] text-[#60a5fa] uppercase">
                    Payment successful
                </span>

                <h1
                    id="payment-success-heading"
                    className="mt-3 text-[22px] leading-7 font-semibold text-[#ededef]"
                >
                    Welcome to HireLoop Pro
                </h1>

                <p className="mt-2 text-[15px] leading-[26px] text-[#9ca3af] sm:text-[16px]">
                    Your payment of{" "}
                    <span className="font-medium text-[#ededef]">
                        {amountLabel}
                    </span>{" "}
                    was received successfully.
                </p>

                <p className="mt-1 text-[13px] leading-5 text-[#a0a0ab]">
                    {email ? (
                        <>
                            A receipt has been sent to{" "}
                            <span className="break-all text-[#ededef]">{email}</span>.
                        </>
                    ) : (
                        "A receipt has been sent to your email."
                    )}
                </p>

                <dl className="mt-6 space-y-3 rounded-xl border border-[#1f2937] bg-black/30 p-4 text-left">
                    <div className="flex items-center gap-2">
                        <span className="flex size-5 items-center justify-center rounded-full bg-emerald-500/15">
                            <ShieldCheck
                                className="size-3.5 text-emerald-400"
                                aria-hidden="true"
                            />
                        </span>
                        <dt className="text-[12px] leading-5 font-medium text-[#a0a0ab]">
                            Payment verified
                        </dt>
                        <dd className="ml-auto text-[11px] leading-5 font-medium text-emerald-400">
                            Paid
                        </dd>
                    </div>

                    <div className="space-y-2.5 border-t border-white/[0.06] pt-3">
                        <div>
                            <dt className="text-[10px] font-medium tracking-[0.08em] text-[#6e6e78] uppercase">
                                Transaction ID
                            </dt>
                            <dd className="mt-1 flex items-center gap-2">
                                <code
                                    title={transactionId ?? undefined}
                                    className="min-w-0 flex-1 truncate font-mono text-[12px] leading-5 text-[#ededef]"
                                >
                                    {transactionId ?? "Not available"}
                                </code>
                                {transactionId && (
                                    <CopyButton
                                        value={transactionId}
                                        label="transaction ID"
                                    />
                                )}
                            </dd>
                        </div>

                        <div>
                            <dt className="text-[10px] font-medium tracking-[0.08em] text-[#6e6e78] uppercase">
                                Session ID
                            </dt>
                            <dd className="mt-1 flex items-center gap-2">
                                <code
                                    title={sessionId}
                                    className="min-w-0 flex-1 truncate font-mono text-[11px] leading-5 text-[#8e9192]"
                                >
                                    {sessionId}
                                </code>
                                <CopyButton
                                    value={sessionId}
                                    label="session ID"
                                />
                            </dd>
                        </div>
                    </div>

                    <div className="flex items-center justify-between gap-3 border-t border-white/[0.06] pt-3">
                        <dt className="text-[11px] leading-5 text-[#6e6e78]">
                            Paid on
                        </dt>
                        <dd className="text-[11px] leading-5 text-[#a0a0ab]">
                            <time dateTime={new Date(paidAt * 1000).toISOString()}>
                                {formatPaymentDate(paidAt)}
                            </time>
                        </dd>
                    </div>
                </dl>

                <Link
                    href="/dashboard/seeker"
                    className="mt-6 inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-white px-5 text-[14px] font-semibold text-[#0b0b0c] transition-colors outline-none hover:bg-white/90 focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#141418]"
                >
                    Go to dashboard
                    <ArrowRight className="size-4" aria-hidden="true" />
                </Link>

                <p className="mt-3 text-[11px] leading-5 text-[#6e6e78]">
                    Keep your transaction ID for your records.
                </p>
            </div>
        </section>
    )
}
