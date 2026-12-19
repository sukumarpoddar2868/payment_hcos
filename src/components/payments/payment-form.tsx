"use client";

import { useState } from "react";

export default function PaymentForm() {
  const [patientName, setPatientName] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState("CONSULTATION");
  const [method, setMethod] = useState("ONLINE");
  const [total, setTotal] = useState("");
  const [cash, setCash] = useState("");
  const [paymentLink, setPaymentLink] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const totalAmount = Number(total) || 0;

  const cashAmount =
    method === "CASH"
      ? totalAmount
      : method === "MIXED"
        ? Number(cash) || 0
        : 0;

  const onlineAmount = totalAmount - cashAmount;

  async function createPayment(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");
    setPaymentLink("");

    if (!patientName.trim() || !phone.trim() || totalAmount <= 0) {
      setMessage("Please enter valid patient and payment details.");
      return;
    }

    if (
      (method === "MIXED" && (cashAmount <= 0 || cashAmount >= totalAmount)) ||
      cashAmount > totalAmount
    ) {
      setMessage("Please enter a valid cash amount.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientName,
          phone,
          category,
          method,
          totalAmount,
          cashAmount,
          onlineAmount,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Payment creation failed.");
      }

      setPaymentLink(data.paymentLink || "");
      setMessage("Payment created successfully!");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    } finally {
      setLoading(false);
    }
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(paymentLink);
      setMessage("Payment link copied!");
    } catch {
      setMessage("Unable to copy the payment link.");
    }
  }

  function shareWhatsApp() {
    const text = `Hello ${patientName}, please complete your online payment of ₹${onlineAmount.toFixed(2)} using this link: ${paymentLink}`;

    window.open(
      `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`,
      "_blank",
    );
  }

  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100";

  const selectClass =
    "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100";

  return (
    <div className="max-w-3xl rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
      <h2 className="text-xl font-semibold text-gray-800">
        Create New Payment
      </h2>

      <p className="mt-1 text-sm text-gray-500">
        Enter patient details and generate a payment link.
      </p>

      <form onSubmit={createPayment} className="mt-8 space-y-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Patient Name
            </label>

            <input
              required
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              placeholder="Enter patient name"
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Phone Number
            </label>

            <input
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter WhatsApp number"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Payment Category
            </label>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={selectClass}
            >
              <option value="CONSULTATION">Consultation Fee</option>
              <option value="TREATMENT">Treatment Fee</option>
              <option value="PACKAGE">Package Payment</option>
              <option value="CLASS">Class Payment</option>
              <option value="ADVANCE">Advance Payment</option>
              <option value="OUTSTANDING_DUES">Outstanding Dues</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Total Amount (₹)
            </label>

            <input
              required
              type="number"
              min="0.01"
              step="0.01"
              value={total}
              onChange={(e) => setTotal(e.target.value)}
              placeholder="Enter total amount"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className="mb-3 block text-sm font-medium text-gray-700">
            Payment Method
          </label>

          <div className="grid grid-cols-3 gap-3">
            {["CASH", "ONLINE", "MIXED"].map((item) => (
              <button
                type="button"
                key={item}
                onClick={() => setMethod(item)}
                className={`rounded-lg border px-3 py-3 text-sm font-medium ${
                  method === item
                    ? "border-blue-600 bg-blue-50 text-blue-700"
                    : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {method === "MIXED" && (
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Cash Amount (₹)
            </label>

            <input
              type="number"
              min="0"
              max={totalAmount}
              step="0.01"
              value={cash}
              onChange={(e) => setCash(e.target.value)}
              placeholder="Enter cash received"
              className={inputClass}
            />
          </div>
        )}

        <div className="rounded-lg bg-gray-50 p-5">
          <h3 className="mb-4 font-semibold text-gray-800">
            Payment Breakdown
          </h3>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-700">Total Amount</span>
              <strong className="text-gray-900">
                ₹{totalAmount.toFixed(2)}
              </strong>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-700">Cash Amount</span>
              <strong className="text-gray-900">
                ₹{cashAmount.toFixed(2)}
              </strong>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-700">Online Amount (PhonePe)</span>
              <strong className="text-blue-700">
                ₹{Math.max(0, onlineAmount).toFixed(2)}
              </strong>
            </div>
          </div>
        </div>

        {message && (
          <p className="rounded-lg bg-blue-50 p-3 text-sm text-blue-700">
            {message}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-blue-700 py-3 font-medium text-white hover:bg-blue-800 disabled:opacity-50"
        >
          {loading ? "Creating Payment..." : "Create Payment"}
        </button>
      </form>

      {paymentLink && onlineAmount > 0 && (
        <div className="mt-6 rounded-lg border border-green-200 bg-green-50 p-5">
          <h3 className="font-semibold text-green-800">
            Payment Link Generated
          </h3>

          <div className="mt-3 break-all rounded-lg border border-gray-200 bg-white p-3 text-sm text-gray-900">
            {paymentLink}
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={copyLink}
              className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800"
            >
              Copy Link
            </button>

            <button
              type="button"
              onClick={shareWhatsApp}
              className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
            >
              Share on WhatsApp
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
