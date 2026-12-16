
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
