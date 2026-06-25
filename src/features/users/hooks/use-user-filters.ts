import { create } from "zustand";

import type {
  UserRole,
  UserStatus,
} from "@prisma/client";

interface UserFilters {
  search: string;

  role?: UserRole;

  status?: UserStatus;

  departmentId?: string;

  createdFrom?: string;

  createdTo?: string;

  setFilters: (
    values: Partial<UserFilters>,
  ) => void;

  clearFilters: () => void;
}

const initialState = {
  search: "",
  role: undefined,
  status: undefined,
  departmentId: undefined,
  createdFrom: undefined,
  createdTo: undefined,
};

export const useUserFilters =
  create<UserFilters>((set) => ({
    ...initialState,

    setFilters: (values) =>
      set((state) => ({
        ...state,
        ...values,
      })),

    clearFilters: () =>
      set(initialState),
  }));