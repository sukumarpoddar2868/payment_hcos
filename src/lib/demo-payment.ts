import { createHmac, timingSafeEqual } from "crypto";

export type DemoPayment = {
  reference: string;
  category: string;
  method: "CASH" | "ONLINE" | "MIXED";
  totalAmount: number;
  cashAmount: number;
  onlineAmount: number;
  createdAt: string;
  expiresAt: number;
};

function getSecret() {
  const secret = process.env.DEMO_LINK_SECRET;

  if (!secret) {
    throw new Error("DEMO_LINK_SECRET is not configured");
  }

  return secret;
}

function createSignature(payload: string) {
  return createHmac("sha256", getSecret())
    .update(payload)
    .digest("base64url");
}

export function createDemoPaymentLink(payment: DemoPayment) {
  const payload = Buffer.from(JSON.stringify(payment)).toString("base64url");
  const signature = createSignature(payload);

  return `${payload}.${signature}`;
}

export function verifyDemoPaymentLink(token: string): DemoPayment | null {
  try {
    const [payload, signature] = token.split(".");

    if (!payload || !signature) return null;

    const expectedSignature = createSignature(payload);
    const actual = Buffer.from(signature);
    const expected = Buffer.from(expectedSignature);

    if (
      actual.length !== expected.length ||
      !timingSafeEqual(actual, expected)
    ) {
      return null;
    }

    const payment = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    ) as DemoPayment;

    if (payment.expiresAt < Date.now()) return null;

    return payment;
  } catch {
    return null;
  }
}
