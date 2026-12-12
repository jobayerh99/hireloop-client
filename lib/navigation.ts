export function getMainNav(role: string = "seeker") {
    return [
        { label: "Browse Jobs", href: "/browse-jobs" },
        { label: "Companies", href: "/companies" },
        { label: "Pricing", href: "/pricing" },
        { label: "Dashboard", href: `/dashboard/${role}` },
    ] as const;
}

export function isNavActive(pathname: string | null, href: string) {
    if (!pathname) return false;

    return pathname === href || pathname.startsWith(`${href}/`);
}