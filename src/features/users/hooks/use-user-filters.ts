import { create } from "zustand";

interface UserFilters {
  search: string;

  role?: string;

  status?: string;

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