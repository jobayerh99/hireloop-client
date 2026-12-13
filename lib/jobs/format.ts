function formatAmount(value: number, frequency: string) {
    if (frequency === "per year" && value >= 1000) {
        const k = value / 1000
        return `$${Number.isInteger(k) ? k : k.toFixed(1)}k`
    }
    return `$${value.toLocaleString("en-US")}`
}

export function formatCompensation(
    minSalary: number,
    maxSalary: number,
    salaryFrequency: string
) {
    const unitMap: Record<string, string> = {
        "per hour": "hr",
        "per month": "mo",
        "per year": "yr",
    }
    const unit = unitMap[salaryFrequency] ?? salaryFrequency

    if (!minSalary && !maxSalary) return "Negotiable"
    if (minSalary && maxSalary) {
        return `${formatAmount(minSalary, salaryFrequency)} – ${formatAmount(maxSalary, salaryFrequency)} / ${unit}`
    }

    const single = minSalary || maxSalary
    return `${formatAmount(single, salaryFrequency)} / ${unit}`
}

export function formatLocation(isRemote: boolean, location: string) {
    if (isRemote && location) {
        return location.toLowerCase().includes("remote")
            ? location
            : `Remote (${location})`
    }
    if (isRemote) return "Remote"
    return location || "Location TBD"
}

export function formatDeadline(deadline: string | null) {
    if (!deadline) return "No deadline"

    const parsed = new Date(`${deadline}T00:00:00`)
    if (Number.isNaN(parsed.getTime())) return deadline

    return parsed.toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
    })
}

/** Short company monogram used when no logo image is available. */
export function getCompanyInitials(company: string) {
    const initials = company
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((word) => word[0]?.toUpperCase() ?? "")
        .join("")

    return initials || "HL"
}

/** Splits a plain-text field into display bullets on new lines or sentence ends. */
export function splitIntoBullets(text: string) {
    return text
        .split(/\r?\n|(?<=[.!?])\s+/)
        .map((item) => item.trim())
        .filter(Boolean)
}

/** Derives short requirement chips from a comma-separated requirements field. */
export function getRequirementTags(requirements: string) {
    return splitIntoBullets(requirements)
        .flatMap((sentence) => sentence.split(","))
        .map((tag) => tag.trim().replace(/^and\s+/i, "").replace(/\.$/, ""))
        .filter(Boolean)
}
