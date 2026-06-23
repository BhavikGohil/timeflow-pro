import { NextResponse } from "next/server";

export const apiSuccess = (
  data: unknown,
  message = "Success",
  status = 200,
) => {
  return NextResponse.json(
    {
      success: true,
      message,
      data,
    },
    { status },
  );
};

export const apiError = (
  message = "Something went wrong",
  status = 500,
) => {
  return NextResponse.json(
    {
      success: false,
      message,
    },
    { status },
  );
};