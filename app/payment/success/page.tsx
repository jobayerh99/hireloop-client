import type { Metadata } from "next"
import { Suspense } from "react"
import { connection } from "next/server"
import { redirect } from "next/navigation"
import type Stripe from "stripe"

import { PaymentStateCard } from "@/app/components/payment/PaymentStateCard"
import { PaymentSuccessCard } from "@/app/components/payment/PaymentSuccessCard"
import { paymentVerify } from "@/lib/actions/payments"
import { formatAmount } from "@/lib/payments/format"
import { checkoutPlan } from "@/lib/payments/plan"
import { stripe } from "@/lib/stripe"

export const metadata: Metadata = {
    title: "Payment successful — HireLoop",
    description: "Your HireLoop Pro payment has been confirmed.",
}

type CheckoutSuccessSearchParams = {
    session_id?: string
}

function PaymentResultLayout({ children }: { children: React.ReactNode }) {
    return (
        <main className="relative isolate flex min-h-[calc(100svh_-_92px)] items-center justify-center overflow-hidden bg-page px-4 py-10 sm:min-h-[calc(100svh_-_102px)] sm:py-12">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 size-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1e3a8a]/10 blur-[120px]"
            />
            <div className="relative z-10 w-full max-w-[512px]">{children}</div>
        </main>
    )
}

function PaymentResultSkeleton() {
    return (
        <div className="h-[600px] w-full animate-pulse rounded-3xl border border-white/[0.07] bg-[#141418]" />
    )
}

async function CheckoutSuccessContent({
    searchParams,
}: {
    searchParams: Promise<CheckoutSuccessSearchParams>
}) {
    await connection()

    const { session_id } = await searchParams

    if (!session_id) {
        return (
            <PaymentResultLayout>
                <PaymentStateCard
                    tone="warning"
                    title="Payment session not found"
                    description="This checkout link is missing a session ID. Return to checkout and try again."
                />
            </PaymentResultLayout>
        )
    }

    let session: Stripe.Checkout.Session

    try {
        session = await stripe.checkout.sessions.retrieve(session_id, {
            expand: ["payment_intent"],
        })
    } catch (error) {
        console.error("Failed to retrieve checkout session:", error)

        return (
            <PaymentResultLayout>
                <PaymentStateCard
                    tone="error"
                    title="We couldn't verify this payment"
                    description="The payment session is invalid or has expired. If you were charged, contact support with the transaction ID from your receipt."
                />
            </PaymentResultLayout>
        )
    }

    if (session.status === "open") {
        redirect("/payment")
    }

    if (session.status !== "complete" || session.payment_status !== "paid") {
        return (
            <PaymentResultLayout>
                <PaymentStateCard
                    tone="warning"
                    title="Payment not completed"
                    description="We couldn't confirm a completed payment for this session. You can return to checkout and try again."
                    actionLabel="Try again"
                />
            </PaymentResultLayout>
        )
    }

    const paymentIntent =
        typeof session.payment_intent === "object" &&
        session.payment_intent !== null
            ? session.payment_intent
            : null

    const transactionId =
        paymentIntent?.id ??
        (typeof session.payment_intent === "string"
            ? session.payment_intent
            : null)

    const amountTotal =
        session.amount_total ??
        paymentIntent?.amount_received ??
        checkoutPlan.price * 100

    const currency = session.currency ?? paymentIntent?.currency ?? "usd"
    const email =
        session.customer_details?.email ?? session.customer_email ?? null
    const paidAt = paymentIntent?.created ?? session.created

    try {
        const verification = await paymentVerify(session_id)
        console.log("Payment verification:", verification)
    } catch (error) {
        // Stripe has already confirmed the payment, so the success page can
        // still be shown even if the account upgrade call fails.
        console.error("Failed to verify payment:", error)
    }

    return (
        <PaymentResultLayout>
            <PaymentSuccessCard
                sessionId={session.id}
                transactionId={transactionId}
                amountLabel={formatAmount(amountTotal, currency)}
                email={email}
                paidAt={paidAt}
            />
        </PaymentResultLayout>
    )
}

export default function CheckoutSuccessPage({
    searchParams,
}: {
    searchParams: Promise<CheckoutSuccessSearchParams>
}) {
    return (
        <Suspense
            fallback={
                <PaymentResultLayout>
                    <PaymentResultSkeleton />
                </PaymentResultLayout>
            }
        >
            <CheckoutSuccessContent searchParams={searchParams} />
        </Suspense>
    )
}
