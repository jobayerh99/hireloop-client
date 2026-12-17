
const API_BASE_URL =
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";

export const getUserPremiumById = async (userId: string) => {
    const response = await fetch(
        `${API_BASE_URL}/users/${userId}/premium`,
        {
            cache: "no-store",
        }
    );

    if (!response.ok) {
        throw new Error("Failed to fetch user premium");
    }

    return response.json();
};


export const updateUserRole = async (userId: string, role: "seeker" | "recruiter" | "admin") => {
    const response = await fetch(`${API_BASE_URL}/users/${userId}/role`, {
        method: "PATCH",
        headers: {
            "Content-Type" : "application/json",
        },
        body: JSON.stringify({role})
    })
    return response.json()
}