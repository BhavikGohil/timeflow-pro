import { api } from "@/lib/api";

interface Department {
  id: string;
  name: string;
}

export async function getDepartments() {
  const response = await api.get("/departments", {
    params: {
      page: 1,
      limit: 1000,
      sortBy: "name",
      sortOrder: "asc",
    },
  });

  return response.data.data.items as Department[];
}