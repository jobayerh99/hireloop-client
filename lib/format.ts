/** Builds up to two uppercase initials for an avatar. */
export function getInitials(name: string) {
    const parts = name.trim().split(/\s+/).filter(Boolean)

    if (parts.length === 0) return "?"

    return parts
        .slice(0, 2)
        .map((part) => part.charAt(0).toUpperCase())
        .join("")
}
