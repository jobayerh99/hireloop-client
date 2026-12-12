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
