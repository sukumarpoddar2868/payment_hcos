import Link from "next/link";

const navigation = [
  { name: "Dashboard", href: "/", icon: "▦" },
  { name: "Payments", href: "/payments", icon: "₹" },
  { name: "Transactions", href: "/transactions", icon: "↔" },
  { name: "Refunds", href: "/refunds", icon: "↩" },
];

export default function Sidebar() {
  return (
    <aside className="flex h-screen w-64 flex-col border-r border-gray-200 bg-white">
      <div className="border-b border-gray-200 px-6 py-6">
        <h1 className="text-2xl font-bold text-blue-700">HCOS</h1>
        <p className="mt-1 text-xs text-gray-500">Payment Management</p>
      </div>

      <nav className="flex-1 space-y-2 px-4 py-6">
        <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
          Menu
        </p>

        {navigation.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-gray-600 transition hover:bg-blue-50 hover:text-blue-700"
          >
            <span className="text-lg">{item.icon}</span>
            {item.name}
          </Link>
        ))}
      </nav>

      <div className="border-t border-gray-200 p-4">
        <p className="text-sm font-medium text-gray-700">HCOS Clinic</p>
        <p className="mt-1 text-xs text-gray-500">Payment Administrator</p>
      </div>
    </aside>
  );
}
