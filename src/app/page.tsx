import Sidebar from "@/components/layout/sidebar";
import Header from "@/components/layout/header";

const stats = [
  {
    title: "Total Revenue",
    amount: "₹1,25,000",
    change: "+12.5%",
    color: "text-blue-700",
    bg: "bg-blue-50",
  },
  {
    title: "Cash Payments",
    amount: "₹45,000",
    change: "36% of revenue",
    color: "text-green-700",
    bg: "bg-green-50",
  },
  {
    title: "Online Payments",
    amount: "₹70,000",
    change: "56% of revenue",
    color: "text-purple-700",
    bg: "bg-purple-50",
  },
  {
    title: "Pending Payments",
    amount: "₹10,000",
    change: "8% of revenue",
    color: "text-orange-700",
    bg: "bg-orange-50",
  },
];

const transactions = [
  {
    id: "HCOS001",
    patient: "Rahul Sharma",
    category: "Consultation",
    method: "PhonePe",
    amount: "₹1,000",
    status: "Paid",
  },
  {
    id: "HCOS002",
    patient: "Priya Singh",
    category: "Treatment",
    method: "Cash",
    amount: "₹2,500",
    status: "Paid",
  },
  {
    id: "HCOS003",
    patient: "Amit Kumar",
    category: "Package",
    method: "PhonePe",
    amount: "₹5,000",
    status: "Pending",
  },
  {
    id: "HCOS004",
    patient: "Neha Gupta",
    category: "Consultation",
    method: "Mixed",
    amount: "₹1,500",
    status: "Paid",
  },
  {
    id: "HCOS005",
    patient: "Rohit Das",
    category: "Class",
    method: "PhonePe",
    amount: "₹800",
    status: "Failed",
  },
];

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <main className="min-w-0 flex-1">
        <Header />

        <div className="space-y-8 p-8">
          {/* Page heading */}
          <section className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                Overview
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                Here's what's happening with your payments.
              </p>
            </div>

            <a
              href="/payments"
              className="rounded-lg bg-blue-700 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-800"
            >
              + Create Payment
            </a>
          </section>

          {/* Statistics */}
          <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.title}
                className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
              >
                <p className="text-sm font-medium text-gray-500">
                  {stat.title}
                </p>

                <h2 className={`mt-4 text-2xl font-bold ${stat.color}`}>
                  {stat.amount}
                </h2>

                <p className="mt-2 text-xs text-gray-500">
                  {stat.change}
                </p>
              </div>
            ))}
          </section>

          {/* Transactions */}
          <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-gray-200 p-6">
              <div>
                <h2 className="text-lg font-semibold text-gray-800">
                  Recent Transactions
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Latest payment activities.
                </p>
              </div>

              <a
                href="/transactions"
                className="text-sm font-medium text-blue-700 hover:underline"
              >
                View All →
              </a>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                  <tr>
                    <th className="px-6 py-4">Transaction ID</th>
                    <th className="px-6 py-4">Patient</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Method</th>
                    <th className="px-6 py-4">Amount</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {transactions.map((transaction) => (
                    <tr
                      key={transaction.id}
                      className="transition hover:bg-gray-50"
                    >
                      <td className="px-6 py-4 font-medium text-gray-700">
                        {transaction.id}
                      </td>

                      <td className="px-6 py-4 text-gray-700">
                        {transaction.patient}
                      </td>

                      <td className="px-6 py-4 text-gray-500">
                        {transaction.category}
                      </td>

                      <td className="px-6 py-4 text-gray-500">
                        {transaction.method}
                      </td>

                      <td className="px-6 py-4 font-semibold text-gray-800">
                        {transaction.amount}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${
                            transaction.status === "Paid"
                              ? "bg-green-100 text-green-700"
                              : transaction.status === "Pending"
                                ? "bg-orange-100 text-orange-700"
                                : "bg-red-100 text-red-700"
                          }`}
                        >
                          {transaction.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Payment information */}
          <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="font-semibold text-gray-800">
                Payment Methods
              </h3>

              <div className="mt-5 space-y-5">
                <div>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-gray-600">Online Payments</span>
                    <span className="font-medium text-gray-800">56%</span>
                  </div>
                  <div className="h-2 rounded-full bg-gray-100">
                    <div className="h-2 w-[56%] rounded-full bg-blue-600" />
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-gray-600">Cash Payments</span>
                    <span className="font-medium text-gray-800">36%</span>
                  </div>
                  <div className="h-2 rounded-full bg-gray-100">
                    <div className="h-2 w-[36%] rounded-full bg-green-500" />
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-gray-600">Other / Mixed</span>
                    <span className="font-medium text-gray-800">8%</span>
                  </div>
                  <div className="h-2 rounded-full bg-gray-100">
                    <div className="h-2 w-[8%] rounded-full bg-purple-500" />
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="font-semibold text-gray-800">
                Payment Overview
              </h3>

              <div className="mt-5 space-y-4">
                <div className="flex items-center justify-between rounded-lg bg-green-50 p-4">
                  <span className="text-sm text-green-800">
                    Successful Payments
                  </span>
                  <span className="font-bold text-green-700">124</span>
                </div>

                <div className="flex items-center justify-between rounded-lg bg-orange-50 p-4">
                  <span className="text-sm text-orange-800">
                    Pending Payments
                  </span>
                  <span className="font-bold text-orange-700">12</span>
                </div>

                <div className="flex items-center justify-between rounded-lg bg-red-50 p-4">
                  <span className="text-sm text-red-800">
                    Failed Payments
                  </span>
                  <span className="font-bold text-red-700">5</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
