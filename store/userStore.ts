import { create } from "zustand";
import { ApiUser } from "@/types/api";
import { User } from "@/types/user";

interface UserState {
  users: ApiUser[];
  filteredUsers: ApiUser[];
  searchQuery: string;
  currentPage: number;
  itemsPerPage: number;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  setUsers: (users: ApiUser[]) => void;
  setSearchQuery: (query: string) => void;
  setCurrentPage: (page: number) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

const initialState = {
  users: [],
  filteredUsers: [],
  searchQuery: "",
  currentPage: 1,
  itemsPerPage: 5,
  isLoading: false,
  error: null,
};

export const useUserStore = create<UserState>((set, get) => ({
  ...initialState,

  setUsers: (users) => {
    set({ users, filteredUsers: users, currentPage: 1 });
  },

  setSearchQuery: (query) => {
    const { users } = get();
    const lowerQuery = query.toLowerCase().trim();
    
    const filtered = lowerQuery
      ? users.filter(
          (user) =>
            user.name.toLowerCase().includes(lowerQuery) ||
            user.email.toLowerCase().includes(lowerQuery)
        )
      : users;

    set({
      searchQuery: query,
      filteredUsers: filtered,
      currentPage: 1, // Reset to first page on search
    });
  },

  setCurrentPage: (page) => {
    set({ currentPage: page });
  },

  setLoading: (loading) => {
    set({ isLoading: loading });
  },

  setError: (error) => {
    set({ error });
  },

  reset: () => {
    set(initialState);
  },
}));

// Helper function to convert ApiUser to User
export function convertApiUserToUser(apiUser: ApiUser): User {
  return {
    id: apiUser.id,
    name: apiUser.name,
    email: apiUser.email,
    phone: apiUser.phone,
    role: apiUser.company.name,
    status: "active", // Default status since API doesn't provide it
  };
}

