import { BadgeCheck, Users } from "lucide-react"

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

import { getInitials } from "@/lib/format"
import type { ManagedUser, UserRole } from "@/lib/types/user"
import { formatJoinedDate } from "@/lib/users/format"
import { USER_ROLE_META } from "@/lib/users/role"
import { cn } from "@/lib/utils"

import { UserRoleBadge } from "./UserRoleBadge"
import { UserRoleSelect } from "./UserRoleSelect"
import { UserStatusBadge } from "./UserStatusBadge"

type AdminUsersTableProps = {
    users: ManagedUser[]
    emptyMessage: string
    onRoleChange: (userId: string, role: UserRole) => void
}

function UserCell({ user }: { user: ManagedUser }) {
    const meta = USER_ROLE_META[user.role]

    return (
        <div className="flex items-center gap-3">
            <span
                aria-hidden="true"
                className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold",
                    meta.avatarClassName
                )}
            >
                {getInitials(user.name)}
            </span>

            <div className="min-w-0">
                <p className="truncate text-[13px] leading-5 font-medium text-[#ededef]">
                    {user.name}
                </p>
                <div className="flex min-w-0 items-center gap-1.5">
                    <p className="truncate text-[12px] leading-4 text-[#a0a0ab]">
                        {user.email}
                    </p>
                    {user.emailVerified ? (
                        <BadgeCheck
                            aria-label="Email verified"
                            className="size-3.5 shrink-0 text-[#4ade80]"
                        />
                    ) : (
                        <span className="shrink-0 text-[10px] leading-4 font-medium text-[#f59e0b]">
                            Unverified
                        </span>
                    )}
                </div>
            </div>
        </div>
    )
}

export function AdminUsersTable({
    users,
    emptyMessage,
    onRoleChange,
}: AdminUsersTableProps) {
    if (users.length === 0) {
        return (
            <div className="flex flex-col items-center px-6 py-16 text-center">
                <span className="flex size-12 items-center justify-center rounded-xl bg-[#1a1a1f] text-[#a0a0ab]">
                    <Users className="size-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 text-base font-semibold text-[#ededef]">
                    No users found
                </h2>
                <p className="mt-1 max-w-xs text-[13px] text-[#a0a0ab]">
                    {emptyMessage}
                </p>
            </div>
        )
    }

    return (
        <>
            <div className="hidden md:block">
                <Table className="table-fixed">
                    <TableHeader className="bg-[#1a1a1f] [&_tr]:border-white/[0.07]">
                        <TableRow className="h-11 border-white/[0.07] hover:bg-transparent">
                            <TableHead className="w-[34%] pl-4 text-[12px] font-medium text-[#6e6e78]">
                                User
                            </TableHead>
                            <TableHead className="w-[15%] px-4 text-[12px] font-medium text-[#6e6e78]">
                                Role
                            </TableHead>
                            <TableHead className="w-[13%] px-4 text-[12px] font-medium text-[#6e6e78]">
                                Status
                            </TableHead>
                            <TableHead className="w-[15%] px-4 text-[12px] font-medium text-[#6e6e78]">
                                Joined
                            </TableHead>
                            <TableHead className="w-[23%] pr-4 text-right text-[12px] font-medium text-[#6e6e78]">
                                Change role
                            </TableHead>
                        </TableRow>
                    </TableHeader>

                    <TableBody>
                        {users.map((user) => (
                            <TableRow
                                key={user.id}
                                className="h-[72px] border-white/[0.07] hover:bg-white/[0.02]"
                            >
                                <TableCell className="pl-4">
                                    <UserCell user={user} />
                                </TableCell>

                                <TableCell className="px-4">
                                    <UserRoleBadge role={user.role} />
                                </TableCell>

                                <TableCell className="px-4">
                                    <UserStatusBadge banned={user.banned} />
                                </TableCell>

                                <TableCell className="px-4 text-[13px] leading-5 text-[#a0a0ab]">
                                    {formatJoinedDate(user.createdAt)}
                                </TableCell>

                                <TableCell className="pr-4">
                                    <div className="flex justify-end">
                                        <UserRoleSelect
                                            value={user.role}
                                            userName={user.name}
                                            onChange={(role) =>
                                                onRoleChange(user.id, role)
                                            }
                                        />
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>

            <div className="divide-y divide-white/[0.07] md:hidden">
                {users.map((user) => (
                    <article key={user.id} className="space-y-4 p-4">
                        <div className="flex items-start justify-between gap-3">
                            <UserCell user={user} />
                            <UserRoleBadge
                                role={user.role}
                                className="shrink-0"
                            />
                        </div>

                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] leading-4 text-[#6e6e78]">
                            <div className="flex items-center gap-2">
                                <span className="uppercase">Status</span>
                                <UserStatusBadge banned={user.banned} />
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="uppercase">Joined</span>
                                <span className="text-[#a0a0ab]">
                                    {formatJoinedDate(user.createdAt)}
                                </span>
                            </div>
                        </div>

                        <div className="flex justify-end">
                            <UserRoleSelect
                                value={user.role}
                                userName={user.name}
                                onChange={(role) =>
                                    onRoleChange(user.id, role)
                                }
                            />
                        </div>
                    </article>
                ))}
            </div>
        </>
    )
}
