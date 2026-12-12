import {
    BarChart3,
    Code2,
    FileText,
    Headphones,
    Layers,
    Megaphone,
    Palette,
    Server,
    ShieldCheck,
    TrendingUp,
    Users,
    type LucideIcon,
} from "lucide-react"

export type JobCategoryMeta = {
    icon: LucideIcon
    iconColor: string
    labelColor: string
}

const categoryMeta: Record<string, JobCategoryMeta> = {
    "Engineering & Tech": {
        icon: Code2,
        iconColor: "text-[#5c53fe]",
        labelColor: "text-[#38bdf8]",
    },
    Engineering: {
        icon: Code2,
        iconColor: "text-[#5c53fe]",
        labelColor: "text-[#38bdf8]",
    },
    Design: {
        icon: Palette,
        iconColor: "text-[#f97316]",
        labelColor: "text-[#f97316]",
    },
    Product: {
        icon: ShieldCheck,
        iconColor: "text-[#818cf8]",
        labelColor: "text-[#c7d2fe]",
    },
    Marketing: {
        icon: Megaphone,
        iconColor: "text-[#c3c0ff]",
        labelColor: "text-[#c3c0ff]",
    },
    Operations: {
        icon: Server,
        iconColor: "text-[#38bdf8]",
        labelColor: "text-[#38bdf8]",
    },
    Infrastructure: {
        icon: Server,
        iconColor: "text-[#38bdf8]",
        labelColor: "text-[#38bdf8]",
    },
    "Data & Analytics": {
        icon: BarChart3,
        iconColor: "text-[#38bdf8]",
        labelColor: "text-[#38bdf8]",
    },
    "Sales & Business": {
        icon: TrendingUp,
        iconColor: "text-[#c3c0ff]",
        labelColor: "text-[#c3c0ff]",
    },
    "Content & Writing": {
        icon: FileText,
        iconColor: "text-[#c7d2fe]",
        labelColor: "text-[#c7d2fe]",
    },
    "Human Resources": {
        icon: Users,
        iconColor: "text-[#c3c0ff]",
        labelColor: "text-[#c3c0ff]",
    },
    "Customer Support": {
        icon: Headphones,
        iconColor: "text-[#38bdf8]",
        labelColor: "text-[#38bdf8]",
    },
    Quality: {
        icon: ShieldCheck,
        iconColor: "text-[#c7d2fe]",
        labelColor: "text-[#c7d2fe]",
    },
}

const fallbackCategory: JobCategoryMeta = {
    icon: Layers,
    iconColor: "text-[#c3c0ff]",
    labelColor: "text-[#a0a0ab]",
}

export function getCategoryMeta(category: string): JobCategoryMeta {
    return categoryMeta[category] ?? fallbackCategory
}
