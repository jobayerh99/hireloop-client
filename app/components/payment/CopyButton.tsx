"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"

import { cn } from "@/lib/utils"

type CopyButtonProps = {
    value: string
    label: string
    className?: string
}

export function CopyButton({ value, label, className }: CopyButtonProps) {
    const [copied, setCopied] = useState(false)

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(value)
            setCopied(true)
            window.setTimeout(() => setCopied(false), 1800)
        } catch {
            // Clipboard access can be blocked; the value remains visible to copy manually.
        }
    }

    return (
        <>
            <button
                type="button"
                onClick={handleCopy}
                aria-label={copied ? `${label} copied` : `Copy ${label}`}
                title={copied ? "Copied" : `Copy ${label}`}
                className={cn(
                    "inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md border border-white/10 text-[#a0a0ab] transition-colors outline-none hover:border-white/20 hover:text-white focus-visible:ring-2 focus-visible:ring-brand/60",
                    className
                )}
            >
                {copied ? (
                    <Check className="size-3.5 text-emerald-400" />
                ) : (
                    <Copy className="size-3.5" />
                )}
            </button>

            <span role="status" aria-live="polite" className="sr-only">
                {copied ? `${label} copied` : ""}
            </span>
        </>
    )
}
