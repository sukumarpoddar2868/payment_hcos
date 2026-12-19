export default function Header() {
  return (
    <header className="flex h-20 items-center justify-between border-b border-gray-200 bg-white px-8">
      <div>
        <h2 className="text-xl font-semibold text-gray-800">
          Payment Dashboard
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Manage your clinic payments and transactions.
        </p>
      </div>

      <div className="flex items-center gap-4">
        <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
          ● System Online
        </span>

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
          A
        </div>
      </div>
    </header>
  );
}
