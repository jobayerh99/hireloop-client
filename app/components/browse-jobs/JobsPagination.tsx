import { ChevronLeft, ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"

type JobsPaginationProps = {
    currentPage?: number
    totalPages?: number
}

const pageButton =
    "inline-flex size-8 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-[#0c0c0f] text-[13px] font-medium text-[#a0a0ab] transition-colors hover:border-white/20 hover:text-white"

export function JobsPagination({
    currentPage = 1,
    totalPages = 1,
}: JobsPaginationProps) {
    if (totalPages <= 1) return null

    const pages = Array.from({ length: totalPages }, (_, index) => index + 1)

    return (
        <nav
            aria-label="Job pagination"
            className="mt-8 flex items-center justify-center gap-2"
        >
            <button
                type="button"
                aria-label="Previous page"
                className={pageButton}
                disabled={currentPage === 1}
            >
                <ChevronLeft className="size-4" aria-hidden="true" />
            </button>

            {pages.map((page) => (
                <button
                    key={page}
                    type="button"
                    aria-label={`Go to page ${page}`}
                    aria-current={page === currentPage ? "page" : undefined}
                    className={cn(
                        pageButton,
                        page === currentPage &&
                            "border-white bg-white text-[#0b0b0c] hover:border-white hover:text-[#0b0b0c]"
                    )}
                >
                    {page}
                </button>
            ))}

            <button
                type="button"
                aria-label="Next page"
                className={pageButton}
                disabled={currentPage === totalPages}
            >
                <ChevronRight className="size-4" aria-hidden="true" />
            </button>
        </nav>
    )
}
