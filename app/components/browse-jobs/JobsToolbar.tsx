import { ChevronDown } from "lucide-react"

const sortOptions = [
    { label: "Most Recent", value: "recent" },
    { label: "Oldest", value: "oldest" },
    { label: "Highest Salary", value: "salary" },
]

type JobsToolbarProps = {
    count: number
    id?: string
}

export function JobsToolbar({ count, id }: JobsToolbarProps) {
    return (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2
                id={id}
                className="text-lg leading-7 font-semibold text-[#ededef] sm:text-[22px]"
            >
                Found {count.toLocaleString()} {count === 1 ? "Job" : "Jobs"}
            </h2>

            <div className="flex items-center gap-2">
                <span className="text-[13px] font-medium text-[#6e6e78]">
                    Sort by:
                </span>
                <div className="relative">
                    <select
                        aria-label="Sort jobs"
                        defaultValue="recent"
                        className="h-9 appearance-none rounded-lg border border-white/10 bg-[#0c0c0f] pr-9 pl-3 text-[13px] text-[#ededef] outline-none focus-visible:border-brand"
                    >
                        {sortOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                    <ChevronDown
                        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-[#8e9192]"
                        aria-hidden="true"
                    />
                </div>
            </div>
        </div>
    )
}
