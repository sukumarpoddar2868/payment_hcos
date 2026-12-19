import { verifyDemoPaymentLink } from "@/lib/demo-payment";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ reference: string }>;
};

export default async function CheckoutPage({ params }: Props) {
  const { reference } = await params;
  const payment = verifyDemoPaymentLink(reference);

  if (!payment) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-50 p-6">
        <div className="w-full max-w-md rounded-xl bg-white p-8 text-center shadow">
          <h1 className="text-xl font-bold text-gray-900">
            Invalid or Expired Link
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            This demonstration payment link is invalid or has expired.
          </p>
        </div>
      </main>
    );
  }

  const formatAmount = (amount: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(amount);

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-lg">
        <div className="bg-blue-700 px-6 py-7 text-center text-white">
          <p className="text-sm font-medium opacity-80">HCOS</p>
          <h1 className="mt-2 text-2xl font-bold">Payment Checkout</h1>
          <p className="mt-1 text-sm opacity-80">Demonstration Mode</p>
        </div>

        <div className="space-y-5 p-6">
          <div className="rounded-lg bg-blue-50 p-4">
            <p className="text-sm text-gray-500">Amount to pay online</p>
            <p className="mt-1 text-3xl font-bold text-blue-700">
              {formatAmount(payment.onlineAmount)}
            </p>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Payment Reference</span>
              <span className="font-medium text-gray-900">
                {payment.reference.slice(0, 18)}...
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">Category</span>
              <span className="font-medium text-gray-900">
                {payment.category.replaceAll("_", " ")}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">Payment Method</span>
              <span className="font-medium text-gray-900">
                {payment.method}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">Total Amount</span>
              <span className="font-medium text-gray-900">
                {formatAmount(payment.totalAmount)}
              </span>
            </div>

            {payment.cashAmount > 0 && (
              <div className="flex justify-between">
                <span className="text-gray-500">Cash Portion</span>
                <span className="font-medium text-gray-900">
                  {formatAmount(payment.cashAmount)}
                </span>
              </div>
            )}
          </div>

          <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            This is a demonstration checkout page. No real payment will be
            collected.
          </div>

          <button
            disabled
            className="w-full cursor-not-allowed rounded-lg bg-gray-300 px-4 py-3 font-semibold text-gray-600"
          >
            PhonePe Payment — Coming Soon
          </button>
        </div>
      </div>
    </main>
  );
}
