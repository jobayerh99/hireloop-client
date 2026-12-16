
import "server-only";

import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export const getSession = async () => {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    return session;
};

export const getUsers = async () => {
    const users = await auth.api.listUsers({
        query: {
            sortBy: "name",
            sortDirection: "desc",
        },
        headers: await headers(),
    });

    return users;
};
