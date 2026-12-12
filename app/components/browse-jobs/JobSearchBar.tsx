"use client"

import { Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { browseSurface } from "@/lib/styles"
import { cn } from "@/lib/utils"

export function JobSearchBar() {
    return (
        <section
            aria-label="Search jobs"
            className={cn("p-5 sm:p-6", browseSurface)}
        >
            <form
                className="flex flex-col gap-4 sm:flex-row"
                onSubmit={(event) => event.preventDefault()}
            >
                <div className="relative flex-1">
                    <Search
                        className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-[#8e9192]"
                        aria-hidden="true"
                    />
                    <Input
                        name="q"
                        type="search"
                        placeholder="Search by job title, keywords..."
                        aria-label="Search by job title or keywords"
                        className="h-[58px] rounded-xl border-white/10 bg-[#1a1a1f] pl-11 text-[13px] text-white placeholder:text-[#a0a0ab] focus-visible:border-brand/60 dark:bg-[#1a1a1f]"
                    />
                </div>

                <Button
                    type="submit"
                    className="h-[58px] shrink-0 rounded-lg bg-white px-6 text-base font-semibold text-[#2f3131] hover:bg-white/90"
                >
                    Search Jobs
                </Button>
            </form>
        </section>
    )
}
