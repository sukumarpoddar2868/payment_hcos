import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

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

    // Basic validation
    if (
      !patientName?.trim() ||
      !phone?.trim() ||
      !Number.isFinite(totalAmount) ||
      totalAmount <= 0 ||
      !Number.isFinite(cashAmount) ||
      !Number.isFinite(onlineAmount) ||
      cashAmount < 0 ||
      onlineAmount < 0 ||
      Math.abs(totalAmount - cashAmount - onlineAmount) > 0.001
    ) {
      return NextResponse.json(
        { error: "Invalid payment details." },
        { status: 400 }
      );
    }

    if (
      !["CASH", "ONLINE", "MIXED"].includes(method) ||
      ![
        "CONSULTATION",
        "TREATMENT",
        "PACKAGE",
        "CLASS",
        "ADVANCE",
        "OUTSTANDING_DUES",
      ].includes(category)
    ) {
      return NextResponse.json(
        { error: "Invalid payment method or category." },
        { status: 400 }
      );
    }

    if (
      (method === "CASH" && (cashAmount !== totalAmount || onlineAmount !== 0)) ||
      (method === "ONLINE" && (cashAmount !== 0 || onlineAmount !== totalAmount)) ||
      (method === "MIXED" && (cashAmount <= 0 || onlineAmount <= 0))
    ) {
      return NextResponse.json(
        { error: "Payment breakdown does not match the selected method." },
        { status: 400 }
      );
    }

    // Demo clinic for local development.
    // Production will use the authenticated clinic's ID.
    const clinic =
      (await prisma.clinic.findFirst()) ??
      (await prisma.clinic.create({
        data: {
          name: "HCOS Demo Clinic",
        },
      }));

    // Find or create patient within this clinic.
    const patient = await prisma.patient.upsert({
      where: {
        clinicId_phone: {
          clinicId: clinic.id,
          phone: phone.trim(),
        },
      },
      update: {
        name: patientName.trim(),
      },
      create: {
        clinicId: clinic.id,
        name: patientName.trim(),
        phone: phone.trim(),
      },
    });

    const payment = await prisma.payment.create({
      data: {
        clinicId: clinic.id,
        patientId: patient.id,
        category,
        method,
        totalAmount,
        cashAmount,
        onlineAmount,
        status:
          onlineAmount === 0
            ? "PAID"
            : cashAmount > 0
              ? "PARTIALLY_PAID"
              : "PENDING",

        ...(onlineAmount > 0
          ? {
              transactions: {
                create: {
                  amount: onlineAmount,
                  gateway: "PHONEPE",
                  status: "PENDING",
                },
              },
            }
          : {}),
      },
    });

    // HCOS checkout URL. PhonePe PG integration comes next.
    const baseUrl =
      process.env.APP_URL || "http://localhost:3000";

    const paymentLink =
      onlineAmount > 0
        ? `${baseUrl}/checkout/${payment.reference}`
        : null;

    if (paymentLink) {
      await prisma.payment.update({
        where: { id: payment.id },
        data: { paymentLink },
      });
    }

    return NextResponse.json({
      success: true,
      paymentId: payment.id,
      reference: payment.reference,
      paymentLink,
      totalAmount,
      cashAmount,
      onlineAmount,
      status: payment.status,
    });
  } catch (error) {
    console.error("Payment creation error:", error);

    return NextResponse.json(
      { error: "Unable to create payment." },
      { status: 500 }
    );
  }
}
