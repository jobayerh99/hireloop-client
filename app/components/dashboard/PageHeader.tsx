import { Fragment, type ReactNode } from "react"
import Link from "next/link"
import { ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"

export type BreadcrumbItem = {
    label: string
    href?: string
}

type PageHeaderProps = {
    breadcrumb: BreadcrumbItem[]
    title: string
    description?: string
    action?: ReactNode
    className?: string
}

export function PageHeader({
    breadcrumb,
    title,
    description,
    action,
    className,
}: PageHeaderProps) {
    return (
        <div
            className={cn(
                "flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
                className
            )}
        >
            <div>
                <nav
                    aria-label="Breadcrumb"
                    className="flex flex-wrap items-center gap-2 text-[13px] text-[#a0a0ab]"
                >
                    {breadcrumb.map((item, index) => {
                        const isLast = index === breadcrumb.length - 1

                        return (
                            <Fragment key={item.label}>
                                {index > 0 && (
                                    <ChevronRight
                                        className="size-3 text-[#5a5a60]"
                                        aria-hidden="true"
                                    />
                                )}
                                {item.href ? (
                                    <Link
                                        href={item.href}
                                        className="transition-colors hover:text-white"
                                    >
                                        {item.label}
                                    </Link>
                                ) : (
                                    <span
                                        className={cn(
                                            isLast && "font-medium text-[#c3c0ff]"
                                        )}
                                    >
                                        {item.label}
                                    </span>
                                )}
                            </Fragment>
                        )
                    })}
                </nav>

                <h1 className="mt-2 text-2xl font-medium tracking-[-0.8px] text-white sm:text-[32px] sm:leading-[42px]">
                    {title}
                </h1>

                {description && (
                    <p className="mt-1 max-w-2xl text-sm text-[#a0a0ab]">
                        {description}
                    </p>
                )}
            </div>

            {action}
        </div>
    )
}
