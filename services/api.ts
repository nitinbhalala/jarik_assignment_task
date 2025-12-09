import { ApiUser } from "@/types/api";

const API_BASE_URL = "https://jsonplaceholder.typicode.com";

export async function fetchUsers(): Promise<ApiUser[]> {
  const response = await fetch(`${API_BASE_URL}/users`, {
    next: { revalidate: 3600 }, // Cache for 1 hour
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch users: ${response.statusText}`);
  }

  return response.json();
}

