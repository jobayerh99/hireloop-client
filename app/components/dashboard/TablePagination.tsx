import { ChevronLeft, ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"

type TablePaginationProps = {
    page: number
    pageSize: number
    total: number
    onPageChange: (page: number) => void
    /** Plural noun shown in the summary, e.g. "users" or "applications". */
    itemLabel?: string
    ariaLabel?: string
}

const pageButton =
    "inline-flex size-8 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-transparent text-[13px] font-medium text-[#a0a0ab] transition-colors hover:border-white/20 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-white/10 disabled:hover:text-[#a0a0ab]"

function getPageNumbers(currentPage: number, totalPages: number) {
    if (totalPages <= 5) {
        return Array.from({ length: totalPages }, (_, index) => index + 1)
    }

    const start = Math.max(1, Math.min(currentPage - 2, totalPages - 4))
    return Array.from({ length: 5 }, (_, index) => start + index)
}

export function TablePagination({
    page,
    pageSize,
    total,
    onPageChange,
    itemLabel = "items",
    ariaLabel = "Pagination",
}: TablePaginationProps) {
    if (total === 0) return null

    const totalPages = Math.max(1, Math.ceil(total / pageSize))
    const start = (page - 1) * pageSize + 1
    const end = Math.min(page * pageSize, total)
    const pages = getPageNumbers(page, totalPages)

    return (
        <div className="flex flex-col gap-3 border-t border-white/[0.07] bg-[#1a1a1f] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p className="text-[13px] leading-5 text-[#a0a0ab]">
                Showing {start}-{end} of {total} {itemLabel}
            </p>

            <nav aria-label={ariaLabel} className="flex items-center gap-1.5">
                <button
                    type="button"
                    aria-label="Previous page"
                    className={pageButton}
                    disabled={page <= 1}
                    onClick={() => onPageChange(page - 1)}
                >
                    <ChevronLeft className="size-4" aria-hidden="true" />
                </button>

                {pages.map((pageNumber) => {
                    const isActive = pageNumber === page

                    return (
                        <button
                            key={pageNumber}
                            type="button"
                            aria-label={`Go to page ${pageNumber}`}
                            aria-current={isActive ? "page" : undefined}
                            className={cn(
                                pageButton,
                                isActive &&
                                    "border-white bg-white text-[#0b0b0c] hover:border-white hover:text-[#0b0b0c]"
                            )}
                            onClick={() => onPageChange(pageNumber)}
                        >
                            {pageNumber}
                        </button>
                    )
                })}

                <button
                    type="button"
                    aria-label="Next page"
                    className={pageButton}
                    disabled={page >= totalPages}
                    onClick={() => onPageChange(page + 1)}
                >
                    <ChevronRight className="size-4" aria-hidden="true" />
                </button>
            </nav>
        </div>
    )
}
