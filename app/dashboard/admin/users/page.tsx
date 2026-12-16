import { Suspense } from "react"
import { connection } from "next/server"
import { redirect } from "next/navigation"
import Link from "next/link"
import { ShieldAlert, Users } from "lucide-react"
import type { Metadata } from "next"

import { AdminUsersView } from "@/app/components/users/AdminUsersView"
import { getSession, getUsers } from "@/lib/core/server"
import { browseSurface, pageContainer } from "@/lib/styles"
import type { ManagedUser } from "@/lib/types/user"
import { normalizeUserRole } from "@/lib/users/role"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
    title: "User Management | HireLoop",
}

type ListedUser = Awaited<ReturnType<typeof getUsers>>["users"][number]

function toManagedUser(user: ListedUser): ManagedUser {
    return {
        id: user.id,
        name: user.name?.trim() || "Unnamed user",
        email: user.email,
        role: normalizeUserRole(user.role),
        emailVerified: Boolean(user.emailVerified),
        banned: Boolean(user.banned),
        createdAt: new Date(user.createdAt).toISOString(),
    }
}

function UsersSkeleton() {
    return (
        <div className={cn(pageContainer, "space-y-6")}>
            <div className="space-y-2">
                <div className="h-4 w-40 animate-pulse rounded bg-white/5" />
                <div className="h-9 w-64 animate-pulse rounded bg-white/5" />
                <div className="h-4 w-96 max-w-full animate-pulse rounded bg-white/5" />
            </div>

            <div className="grid grid-cols-2 gap-4 xl:grid-cols-4 xl:gap-6">
                {Array.from({ length: 4 }).map((_, index) => (
                    <div
                        key={index}
                        className={cn(
                            "h-[86px] animate-pulse",
                            browseSurface
                        )}
                    />
                ))}
            </div>

            <div className={cn("h-[430px] animate-pulse", browseSurface)} />
        </div>
    )
}

function PageMessage({
    icon,
    title,
    description,
    action,
}: {
    icon: React.ReactNode
    title: string
    description: string
    action: React.ReactNode
}) {
    return (
        <div className={pageContainer}>
            <div
                className={cn(
                    "flex flex-col items-center justify-center px-6 py-20 text-center",
                    browseSurface
                )}
            >
                <div className="flex size-12 items-center justify-center rounded-xl bg-[#232327] text-[#c3c0ff]">
                    {icon}
                </div>
                <h1 className="mt-4 text-xl font-semibold text-white">
                    {title}
                </h1>
                <p className="mt-2 max-w-sm text-sm text-[#a0a0ab]">
                    {description}
                </p>
                {action}
            </div>
        </div>
    )
}

function AdminAccessDenied() {
    return (
        <PageMessage
            icon={<ShieldAlert className="size-6" aria-hidden="true" />}
            title="Admin access required"
            description="You need an administrator account to manage platform users."
            action={
                <Link
                    href="/dashboard"
                    className="mt-6 inline-flex h-10 items-center rounded-xl bg-brand px-4 text-sm font-medium text-white transition-colors hover:bg-brand-hover"
                >
                    Back to dashboard
                </Link>
            }
        />
    )
}

function UsersUnavailable() {
    return (
        <PageMessage
            icon={<Users className="size-6" aria-hidden="true" />}
            title="Couldn't load users"
            description="Something went wrong while loading the user list. Please try again."
            action={
                <Link
                    href="/dashboard/admin/users"
                    className="mt-6 inline-flex h-10 items-center rounded-xl bg-brand px-4 text-sm font-medium text-white transition-colors hover:bg-brand-hover"
                >
                    Try again
                </Link>
            }
        />
    )
}

async function UsersContent() {
    await connection()

    const session = await getSession()

    if (!session?.user) {
        redirect("/sign-in")
    }

    if (normalizeUserRole(session.user.role) !== "admin") {
        return <AdminAccessDenied />
    }

    let users: ManagedUser[]

    try {
        const result = await getUsers()
        users = (result.users ?? [])
            .map(toManagedUser)
            .sort((a, b) => a.name.localeCompare(b.name))
    } catch (error) {
        console.error("Failed to load users:", error)
        return <UsersUnavailable />
    }

    return <AdminUsersView users={users} />
}

const AdminUsersPage = () => {
    return (
        <main className="flex-1">
            <Suspense fallback={<UsersSkeleton />}>
                <UsersContent />
            </Suspense>
        </main>
    )
}

export default AdminUsersPage
