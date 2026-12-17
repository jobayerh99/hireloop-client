"use client"

import { useMemo, useState } from "react"
import { Search } from "lucide-react"

import { Input } from "@/components/ui/input"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

import { PageHeader } from "@/app/components/dashboard/PageHeader"
import { StatCards } from "@/app/components/dashboard/StatCards"
import { TablePagination } from "@/app/components/dashboard/TablePagination"
import { browseSurface, pageContainer } from "@/lib/styles"
import type { ManagedUser, UserRole } from "@/lib/types/user"
import { USER_ROLES } from "@/lib/users/constants"
import { USER_ROLE_META } from "@/lib/users/role"
import { cn } from "@/lib/utils"

import { AdminUsersTable } from "./AdminUsersTable"
import { updateUserRole } from "@/lib/api/users"

type RoleFilter = UserRole | "all"

type AdminUsersViewProps = {
    users: ManagedUser[]
}

const PAGE_SIZE = 8

export function AdminUsersView({
    users: initialUsers,
}: AdminUsersViewProps) {
    const [users, setUsers] = useState(initialUsers)
    const [query, setQuery] = useState("")
    const [roleFilter, setRoleFilter] = useState<RoleFilter>("all")
    const [page, setPage] = useState(1)

    const filtered = useMemo(() => {
        const search = query.trim().toLowerCase()

        return users.filter((user) => {
            if (roleFilter !== "all" && user.role !== roleFilter) {
                return false
            }

            if (!search) return true

            return [user.name, user.email].some((value) =>
                value.toLowerCase().includes(search)
            )
        })
    }, [users, query, roleFilter])

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
    const currentPage = Math.min(page, totalPages)
    const visibleUsers = filtered.slice(
        (currentPage - 1) * PAGE_SIZE,
        currentPage * PAGE_SIZE
    )

    const countByRole = (role: UserRole) =>
        users.filter((user) => user.role === role).length

    const stats = [
        { label: "Total users", value: users.length },
        { label: "Admins", value: countByRole("admin") },
        { label: "Recruiters", value: countByRole("recruiter") },
        { label: "Seekers", value: countByRole("seeker") },
    ]

    const emptyMessage =
        users.length === 0
            ? "Registered accounts will appear here."
            : "No users match your search or role filter."

    const handleRoleChange = async (id: string, role: UserRole) => {

        const res = await updateUserRole(id, role)

        if (res.modifiedCount > 0) {
            setUsers((current) =>
                current.map((user) =>
                    user.id === id ? { ...user, role } : user
                )
            )
        }
    }

    return (
        <div className={cn(pageContainer, "space-y-6")}>
            <PageHeader
                breadcrumb={[
                    { label: "Admin" },
                    { label: "User Management" },
                ]}
                title="User Management"
                description="Review every HireLoop account, check its status, and control access levels."
            />

            <StatCards stats={stats} />

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative w-full sm:w-[280px]">
                    <Search
                        className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-[#828997]"
                        aria-hidden="true"
                    />
                    <Input
                        type="search"
                        value={query}
                        onChange={(event) => {
                            setQuery(event.target.value)
                            setPage(1)
                        }}
                        placeholder="Search by name or email..."
                        aria-label="Search users"
                        className="h-10 rounded-lg border-white/10 bg-[#0c0c0f] pl-9 text-[13px] text-white placeholder:text-[#828997] focus-visible:border-white/20 dark:bg-[#0c0c0f]"
                    />
                </div>

                <div className="flex items-center gap-2">
                    <span className="text-[12px] font-medium text-[#6e6e78]">
                        Role
                    </span>
                    <Select
                        value={roleFilter}
                        onValueChange={(next) => {
                            setRoleFilter(next as RoleFilter)
                            setPage(1)
                        }}
                    >
                        <SelectTrigger
                            aria-label="Filter users by role"
                            className="h-10 w-[150px] rounded-lg border-white/10 bg-[#0c0c0f] px-3 text-[13px] text-[#ededef] dark:bg-[#0c0c0f] dark:hover:bg-[#1a1a1f]"
                        >
                            <SelectValue>
                                {roleFilter === "all"
                                    ? "All roles"
                                    : USER_ROLE_META[roleFilter].label}
                            </SelectValue>
                        </SelectTrigger>

                        <SelectContent className="border border-white/10 bg-[#1e1e21] text-[#ededef]">
                            <SelectItem
                                value="all"
                                className="text-[12px] focus:bg-white/10 focus:text-white"
                            >
                                All roles
                            </SelectItem>
                            {USER_ROLES.map((role) => (
                                <SelectItem
                                    key={role}
                                    value={role}
                                    className="text-[12px] focus:bg-white/10 focus:text-white"
                                >
                                    {USER_ROLE_META[role].label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <section
                aria-label="Users"
                className={cn("overflow-hidden", browseSurface)}
            >
                <AdminUsersTable
                    users={visibleUsers}
                    emptyMessage={emptyMessage}
                    onRoleChange={handleRoleChange}
                />

                <TablePagination
                    page={currentPage}
                    pageSize={PAGE_SIZE}
                    total={filtered.length}
                    onPageChange={setPage}
                    itemLabel="users"
                    ariaLabel="Users pagination"
                />
            </section>
        </div>
    )
}
