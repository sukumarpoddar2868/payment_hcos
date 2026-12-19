import Sidebar from "@/components/layout/sidebar";
import Header from "@/components/layout/header";
import PaymentForm from "@/components/payments/payment-form";

export default function PaymentsPage() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <main className="min-w-0 flex-1">
        <Header />

        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-800">Create Payment</h1>

            <p className="mt-2 text-sm text-gray-500">
              Create patient payments and share online payment links.
            </p>
          </div>

          <PaymentForm />
        </div>
      </main>
    </div>
  );
}
