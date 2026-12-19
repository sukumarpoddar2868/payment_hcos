import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";
import {
  createDemoPaymentLink,
  type DemoPayment,
} from "@/lib/demo-payment";

export const runtime = "nodejs";

const allowedCategories = [
  "CONSULTATION",
  "TREATMENT",
  "PACKAGE",
  "CLASS",
  "ADVANCE",
  "OUTSTANDING_DUES",
];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      patientName,
      phone,
      category,
      method,
      totalAmount,
      cashAmount,
      onlineAmount,
    } = body;

    if (!patientName || !phone || !category || !method) {
      return NextResponse.json(
        { success: false, message: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    if (!allowedCategories.includes(category)) {
      return NextResponse.json(
        { success: false, message: "Invalid payment category." },
        { status: 400 }
      );
    }

    if (!["CASH", "ONLINE", "MIXED"].includes(method)) {
      return NextResponse.json(
        { success: false, message: "Invalid payment method." },
        { status: 400 }
      );
    }

    const total = Number(totalAmount);
    const cash = Number(cashAmount);
    const online = Number(onlineAmount);

    if (
      !Number.isFinite(total) ||
      !Number.isFinite(cash) ||
      !Number.isFinite(online) ||
      total <= 0 ||
      cash < 0 ||
      online < 0 ||
      Math.abs(total - cash - online) > 0.01
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid payment amounts." },
        { status: 400 }
      );
    }

    if (
      (method === "CASH" && (cash !== total || online !== 0)) ||
      (method === "ONLINE" && (cash !== 0 || online !== total)) ||
      (method === "MIXED" && (cash <= 0 || online <= 0))
    ) {
      return NextResponse.json(
        { success: false, message: "Payment amounts do not match the selected method." },
        { status: 400 }
      );
    }

    const reference = `DEMO-${randomUUID()}`;

    let paymentLink: string | null = null;

    if (online > 0) {
      const payment: DemoPayment = {
        reference,
        category,
        method,
        totalAmount: total,
        cashAmount: cash,
        onlineAmount: online,
        createdAt: new Date().toISOString(),
        expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000,
      };

      const token = createDemoPaymentLink(payment);
      const appUrl = process.env.APP_URL || request.nextUrl.origin;

      paymentLink = `${appUrl}/checkout/${token}`;
    }

    return NextResponse.json({
      success: true,
      message: "Demo payment created successfully.",
      reference,
      paymentLink,
      totalAmount: total,
      cashAmount: cash,
      onlineAmount: online,
      status: online === 0 ? "PAID" : cash > 0 ? "PARTIALLY_PAID" : "PENDING",
      demoMode: true,
    });
  } catch (error) {
    console.error("Demo payment creation error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to create demo payment." },
      { status: 500 }
    );
  }
}
