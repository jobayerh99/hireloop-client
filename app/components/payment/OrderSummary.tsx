import { CalendarClock, Check, Sparkles } from "lucide-react"

import { checkoutPlan, formatUsd } from "@/lib/payments/plan"
import { browseSurface } from "@/lib/styles"
import { cn } from "@/lib/utils"

const price = formatUsd(checkoutPlan.price)

export function OrderSummary() {
    return (
        <section
            aria-labelledby="order-summary-heading"
            className={cn("overflow-hidden", browseSurface)}
        >
            <h2
                id="order-summary-heading"
                className="border-b border-white/[0.07] px-5 py-4 text-[14px] font-semibold text-[#ededef] sm:px-6"
            >
                Order summary
            </h2>

            <div className="space-y-5 p-5 sm:p-6">
                <div className="flex items-start gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand/15 text-[#c3c0ff]">
                        <Sparkles className="size-5" aria-hidden="true" />
                    </span>

                    <div className="min-w-0 flex-1">
                        <p className="text-[15px] leading-5 font-semibold text-[#ededef]">
                            {checkoutPlan.name}
                        </p>
                        <p className="mt-0.5 text-[13px] leading-5 text-[#a0a0ab]">
                            {checkoutPlan.tagline}
                        </p>
                    </div>

                    <div className="text-right">
                        <p className="text-[16px] leading-5 font-semibold text-[#ededef]">
                            {price}
                        </p>
                        <p className="mt-0.5 text-[12px] leading-4 text-[#a0a0ab]">
                            per month
                        </p>
                    </div>
                </div>

                <ul className="space-y-2.5">
                    {checkoutPlan.features.map((feature) => (
                        <li
                            key={feature}
                            className="flex items-center gap-2 text-[13px] leading-5 text-[#a0a0ab]"
                        >
                            <Check
                                className="size-3.5 shrink-0 text-[#22c55e]"
                                aria-hidden="true"
                            />
                            {feature}
                        </li>
                    ))}
                </ul>

                <div className="space-y-3 border-t border-white/[0.07] pt-5 text-[13px] leading-5">
                    <div className="flex items-center justify-between gap-3">
                        <span className="text-[#a0a0ab]">Subtotal</span>
                        <span className="text-[#ededef]">{price}</span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                        <span className="text-[#a0a0ab]">Tax</span>
                        <span className="text-right text-[#a0a0ab]">
                            Calculated at checkout
                        </span>
                    </div>

                    <div className="flex items-center justify-between gap-3 border-t border-white/[0.07] pt-3 text-[14px] font-semibold">
                        <span className="text-[#ededef]">Total due today</span>
                        <span className="text-[#ededef]">{price}</span>
                    </div>
                </div>

                <p className="flex items-start gap-2 rounded-lg bg-white/[0.03] p-3 text-[12px] leading-5 text-[#a0a0ab]">
                    <CalendarClock
                        className="mt-0.5 size-3.5 shrink-0"
                        aria-hidden="true"
                    />
                    Renews monthly. Cancel anytime from your billing settings.
                </p>
            </div>
        </section>
    )
}
