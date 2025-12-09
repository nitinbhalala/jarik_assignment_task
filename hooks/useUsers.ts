import { useEffect } from "react";
import { fetchUsers } from "@/services/api";
import { useUserStore } from "@/store/userStore";

export function useUsers() {
  const {
    users,
    isLoading,
    error,
    setUsers,
    setLoading,
    setError,
  } = useUserStore();

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await fetchUsers();
      setUsers(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to fetch users"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (users.length === 0) {
      fetchData();
    }
  }, []);

  return {
    fetchData,
    isLoading,
    error,
  };
}

