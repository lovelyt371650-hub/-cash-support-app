export default function Dashboard() {
  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="bg-green-500 text-black rounded-3xl p-6">
        <h1 className="text-2xl font-bold">
          Available Balance
        </h1>

        <p className="text-5xl font-bold mt-4">
          $2,450.00
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-6">
        <button className="bg-zinc-900 p-5 rounded-2xl">
          Add Money
        </button>

        <button className="bg-zinc-900 p-5 rounded-2xl">
          Withdraw
        </button>
      </div>
    </div>
  );
}
