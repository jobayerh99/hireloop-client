/**
 * Shared Tailwind class recipes.
 * Keeping the repeated theme values here makes pages and components consistent.
 */

/* Layout */

export const pageContainer = "mx-auto w-full px-4 py-6 sm:px-6 sm:py-8"

export const narrowPageContainer = "mx-auto w-full max-w-[1128px] px-6 py-6"

export const surfaceCard =
    "rounded-2xl border border-[#232327] bg-[#151516]"

/* Table */

export const tableHeadCell =
    "h-[50px] px-3 text-[12px] font-semibold tracking-[0.6px] text-[#a0a0ab] uppercase"

export const tableRow = "h-[77px] border-[#232327] transition-colors hover:bg-[#1a1a1d]/70"

/* Forms */

export const formField =
    "h-11 rounded-xl border-transparent bg-[#1e1e21] px-4 text-sm text-white placeholder:text-[#a0a0ab] focus-visible:border-brand/50 dark:bg-[#1e1e21]"

export const formFieldWithIcon = `${formField} pl-11`

export const formFieldCompact =
    "h-10 rounded-xl border-[#232327] bg-[#1e1e21] px-3.5 text-sm text-white placeholder:text-[#a0a0ab] focus-visible:border-brand/60"

export const formSelect =
    "h-11 w-full rounded-xl border-transparent bg-[#1e1e21] px-4 text-sm text-white data-placeholder:text-[#a0a0ab] dark:bg-[#1e1e21] dark:hover:bg-[#232327]"

export const formSelectCompact =
    "h-10 w-full rounded-xl border-[#232327] bg-[#1e1e21] px-3.5 text-sm text-white"

export const formTextarea =
    "min-h-[98px] rounded-xl border-transparent bg-[#1e1e21] p-4 text-sm text-white placeholder:text-[#a0a0ab] focus-visible:border-brand/50 dark:bg-[#1e1e21]"

export const formTextareaCompact =
    "min-h-[88px] rounded-xl border-[#232327] bg-[#1e1e21] p-3.5 text-sm text-white placeholder:text-[#a0a0ab] focus-visible:border-brand/60"

export const remoteSwitch =
    "data-[size=default]:h-6 data-[size=default]:w-11 data-unchecked:bg-[#1f1f1f] data-checked:bg-brand [&_[data-slot=switch-thumb]]:size-5! [&_[data-slot=switch-thumb]]:bg-white!"

/* Buttons */

export const primaryButton =
    "h-10 rounded-xl bg-brand px-4 text-sm font-medium text-white hover:bg-brand-hover"

export const primaryButtonLarge =
    "h-11 shrink-0 rounded-xl bg-brand px-6 text-sm font-medium text-white hover:bg-brand-hover"

export const secondaryButton =
    "h-10 rounded-xl border-[#232327] bg-[#1f1f1f] px-4 text-sm text-white hover:bg-[#232327]"

export const updateButton =
    "inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg bg-[#5c53fe]/20 px-3 text-[12px] font-medium text-[#c3c0ff] transition-colors hover:bg-[#5c53fe]/30"

export const iconButton =
    "inline-flex size-8 cursor-pointer items-center justify-center rounded-lg text-[#a1a4aa] transition-colors hover:bg-[#1f1f1f] hover:text-white"

export const iconTile =
    "flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#232327]"

/* Public pages */

export const browseSurface =
    "rounded-2xl border border-white/[0.07] bg-[#141418]"

export const browseChip = "border border-white/10 bg-[#1a1a1f]"
