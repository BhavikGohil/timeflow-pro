import { apiError, apiSuccess } from "@/lib/api-response";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const departments =
      await prisma.department.findMany({
        orderBy: {
          name: "asc",
        },
      });

    return apiSuccess(departments);
  } catch (error) {
    console.error(
      "GET /api/departments ERROR:",
      error,
    );

    return apiError(
      "Failed to fetch departments",
      500,
    );
  }
}