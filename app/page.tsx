import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-black text-white p-6">
      <div className="bg-green-500 text-black rounded-3xl p-6">
        <h1 className="text-4xl font-bold">
          Cash Support
        </h1>

        <p className="mt-3 text-lg">
          Send, receive and manage support funds instantly.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-6">
        <Link href="/login">
          <button className="bg-zinc-900 rounded-2xl p-5 w-full text-left">
            Login
          </button>
        </Link>

        <Link href="/signup">
          <button className="bg-zinc-900 rounded-2xl p-5 w-full text-left">
            Sign Up
          </button>
        </Link>
      </div>

      <div className="bg-zinc-900 rounded-3xl p-6 mt-6">
        <h2 className="text-2xl font-bold mb-3">
          Features
        </h2>

        <ul className="space-y-2 text-zinc-300">
          <li>• Wallet Dashboard</li>
          <li>• Withdrawal Requests</li>
          <li>• Pending Transactions</li>
          <li>• Admin Controls</li>
          <li>• Cash App Style UI</li>
        </ul>
      </div>
    </main>
  );
}
