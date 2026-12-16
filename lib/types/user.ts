export type UserRole = "seeker" | "recruiter" | "admin"

/** A user row rendered by the admin user management page. */
export type ManagedUser = {
    id: string
    name: string
    email: string
    role: UserRole
    emailVerified: boolean
    banned: boolean
    createdAt: string
}
