import { cn } from "@/lib/utils"
import { getCategoryMeta } from "@/lib/jobs/category"
import { iconTile } from "@/lib/styles"

type JobCategoryIconProps = {
    category: string
    className?: string
}

export function JobCategoryIcon({ category, className }: JobCategoryIconProps) {
    const { icon: Icon, iconColor } = getCategoryMeta(category)

    return (
        <span className={cn(iconTile, className)}>
            <Icon className={cn("size-4", iconColor)} aria-hidden="true" />
        </span>
    )
}
