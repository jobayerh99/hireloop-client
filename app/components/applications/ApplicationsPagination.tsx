import { TablePagination } from "@/app/components/dashboard/TablePagination"

type ApplicationsPaginationProps = {
    page: number
    pageSize: number
    total: number
    onPageChange: (page: number) => void
}

export function ApplicationsPagination({
    page,
    pageSize,
    total,
    onPageChange,
}: ApplicationsPaginationProps) {
    return (
        <TablePagination
            page={page}
            pageSize={pageSize}
            total={total}
            onPageChange={onPageChange}
            itemLabel="applications"
            ariaLabel="Applications pagination"
        />
    )
}
