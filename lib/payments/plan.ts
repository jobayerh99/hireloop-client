/**
 * Plan details shown on the checkout page.
 * The price is displayed here now and will be used to create the Stripe
 * Checkout Session once billing is wired up.
 */

export const checkoutPlan = {
    name: "Hireloop Pro Plan",
    tagline: "Monthly subscription",
    price: 20,
    interval: "month",
    features: [
        "Access to all features",
        "Unlimited job applications",
        "Cancel anytime",
    ],
} as const

export function formatUsd(amount: number) {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    }).format(amount)
}
