import type { Metadata } from "next"
import { Lock } from "lucide-react"

import { OrderSummary } from "@/app/components/payment/OrderSummary"
import { PaymentForm } from "@/app/components/payment/PaymentForm"

export const metadata: Metadata = {
    title: "Secure checkout — HireLoop",
    description:
        "Complete your HireLoop Pro subscription payment securely with Stripe.",
}

const PaymentPage = async ({ searchParams }: { searchParams: Promise<{ canceled?: string }> }) => {

    const { canceled } = await searchParams

    if (canceled) {
        console.log(
            'Order canceled -- continue to shop around and check out when you\'re ready.'
        )
    }

    return (
        <main className="mx-auto w-full max-w-[1120px] px-4 py-8 sm:px-6 sm:py-12">
            <div className="mb-8 max-w-2xl">
                <p className="inline-flex items-center gap-1.5 text-[12px] leading-5 font-medium tracking-[0.08em] text-[#a0a0ab] uppercase">
                    <Lock className="size-3.5" aria-hidden="true" />
                    Secure checkout
                </p>

                <h1 className="mt-3 text-[28px] leading-tight font-semibold text-[#ededef] sm:text-[32px]">
                    Complete your payment
                </h1>

                <p className="mt-2 text-[14px] leading-6 text-[#a0a0ab]">
                    Review your order and continue to Stripe to finish your
                    HireLoop Pro subscription.
                </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
                <div className="order-2 lg:order-1 lg:sticky lg:top-28">
                    <OrderSummary />
                </div>

                <div className="order-1 lg:order-2">
                    <PaymentForm />
                </div>
            </div>
        </main>
    )
}

export default PaymentPage
