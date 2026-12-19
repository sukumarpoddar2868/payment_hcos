import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({
    success: true,
    message: "PhonePe webhook integration is not configured yet.",
  });
}
