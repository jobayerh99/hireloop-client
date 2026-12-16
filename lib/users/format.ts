const joinedDateFormatter = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
})

/** Formats a user's creation date without server/client timezone drift. */
export function formatJoinedDate(value: string) {
    const date = new Date(value)

    if (Number.isNaN(date.getTime())) return "—"

    return joinedDateFormatter.format(date)
}
