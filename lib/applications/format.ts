/** Builds up to two uppercase initials for an applicant avatar. */
export function getInitials(name: string) {
    const parts = name.trim().split(/\s+/).filter(Boolean)

    if (parts.length === 0) return "?"

    return parts
        .slice(0, 2)
        .map((part) => part.charAt(0).toUpperCase())
        .join("")
}

/** Formats an ISO timestamp as a short "2 hours ago" style label. */
export function formatRelativeTime(value: string, now: number) {
    const date = new Date(value)

    if (Number.isNaN(date.getTime())) return "—"

    const seconds = Math.max(0, Math.floor((now - date.getTime()) / 1000))
    const minutes = Math.floor(seconds / 60)
    if (minutes < 1) return "Just now"
    if (minutes < 60) return `${minutes} minute${minutes === 1 ? "" : "s"} ago`

    const hours = Math.floor(minutes / 60)
    if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`

    const days = Math.floor(hours / 24)
    if (days < 7) return `${days} day${days === 1 ? "" : "s"} ago`

    const weeks = Math.floor(days / 7)
    if (weeks < 5) return `${weeks} week${weeks === 1 ? "" : "s"} ago`

    const months = Math.floor(days / 30)
    if (months < 12) return `${months} month${months === 1 ? "" : "s"} ago`

    const years = Math.floor(days / 365)
    return `${years} year${years === 1 ? "" : "s"} ago`
}
