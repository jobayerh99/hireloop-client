/** Formats a Stripe amount (in the smallest currency unit) for display. */
export function formatAmount(amountInCents: number, currency: string) {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: currency.toUpperCase(),
    }).format(amountInCents / 100)
}

/** Formats a Stripe Unix timestamp (seconds) as a readable date and time. */
export function formatPaymentDate(timestamp: number) {
    return new Intl.DateTimeFormat("en-US", {
        dateStyle: "medium",
        timeStyle: "short",
    }).format(new Date(timestamp * 1000))
}
