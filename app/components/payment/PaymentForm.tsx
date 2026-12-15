"use client"

import { useState } from "react"
import { CreditCard, Info, Lock, ShieldCheck } from "lucide-react"

import { Input } from "@/components/ui/input"

import { checkoutPlan, formatUsd } from "@/lib/payments/plan"
import { browseSurface } from "@/lib/styles"
import { cn } from "@/lib/utils"

const price = formatUsd(checkoutPlan.price)

export function PaymentForm() {
    const [stripeNotice, setStripeNotice] = useState(false)

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        // TODO: create a Stripe Checkout Session on the server and redirect
        // the customer to `session.url` instead of showing this notice.
        setStripeNotice(true)
    }

    return (
        <section
            aria-labelledby="payment-heading"
            className={cn("overflow-hidden", browseSurface)}
        >
            <h2
                id="payment-heading"
                className="border-b border-white/[0.07] px-5 py-4 text-[14px] font-semibold text-[#ededef] sm:px-6"
            >
                Payment information
            </h2>

            <form 
            action="/api/checkout_sessions"
            method="POST"
             className="space-y-5 p-5 sm:p-6">
                {/* <div className="space-y-2">
                    <label
                        htmlFor="checkout-email"
                        className="text-[13px] leading-5 font-medium text-[#ededef]"
                    >
                        Email
                    </label>
                    <Input
                        id="checkout-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="you@example.com"
                        className="h-11 rounded-xl border-white/10 bg-[#1b1b1c] px-3.5 text-[14px] text-white placeholder:text-[#888891] focus-visible:border-brand/60 focus-visible:ring-brand/20 dark:bg-[#1b1b1c]"
                    />
                    <p className="text-[12px] leading-5 text-[#a0a0ab]">
                        We&apos;ll send your receipt and subscription details
                        here.
                    </p>
                </div> */}

                <div className="space-y-2">
                    <p className="text-[13px] leading-5 font-medium text-[#ededef]">
                        Payment method
                    </p>

                    <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#1a1a1f] p-3.5">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.06] text-[#c3c0ff]">
                            <CreditCard className="size-4" aria-hidden="true" />
                        </span>

                        <div className="min-w-0 flex-1">
                            <p className="text-[13px] leading-5 font-medium text-[#ededef]">
                                Credit or debit card
                            </p>
                            <p className="text-[12px] leading-4 text-[#a0a0ab]">
                                Visa, Mastercard, Amex
                            </p>
                        </div>

                        <Lock
                            className="size-4 shrink-0 text-[#6e6e78]"
                            aria-hidden="true"
                        />
                    </div>

                    <p className="text-[12px] leading-5 text-[#a0a0ab]">
                        You&apos;ll enter your card details on Stripe&apos;s
                        secure checkout.
                    </p>
                </div>

                <button
                    type="submit"
                    role="link"
                    className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand px-5 text-[14px] font-semibold text-white transition-colors outline-none hover:bg-brand-hover focus-visible:ring-2 focus-visible:ring-brand/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#141418]"
                >
                    <Lock className="size-4" aria-hidden="true" />
                    Pay {price}
                </button>

                {stripeNotice && (
                    <p
                        role="status"
                        aria-live="polite"
                        className="flex items-start gap-2 rounded-xl border border-brand/25 bg-brand/10 p-3 text-[12px] leading-5 text-[#c3c0ff]"
                    >
                        <Info
                            className="mt-0.5 size-3.5 shrink-0"
                            aria-hidden="true"
                        />
                        Stripe checkout isn&apos;t connected yet. This button
                        will open Stripe&apos;s secure payment page once billing
                        is enabled.
                    </p>
                )}

                <div className="flex items-center justify-center gap-1.5 text-[12px] leading-5 text-[#a0a0ab]">
                    <ShieldCheck
                        className="size-3.5 shrink-0"
                        aria-hidden="true"
                    />
                    Payments are encrypted and processed by Stripe.
                </div>

                <p className="text-center text-[11px] leading-5 text-[#8e9192]">
                    By paying, you agree to the HireLoop Terms of Service and
                    authorize a recurring monthly charge of {price}. Cancel
                    anytime.
                </p>
            </form>
        </section>
    )
}
