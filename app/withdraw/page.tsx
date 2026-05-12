"use client";

import { useState } from "react";

export default function WithdrawPage() {
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState("");
  const [tag, setTag] = useState("");

  const submitRequest = () => {
    alert("Withdrawal request submitted");
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <h1 className="text-3xl font-bold text-green-500 mb-6">
        Withdraw Funds
      </h1>

      <input
        className="w-full p-3 rounded-xl bg-zinc-900 mb-4"
        placeholder="Amount"
        onChange={(e) => setAmount(e.target.value)}
      />

      <select
        className="w-full p-3 rounded-xl bg-zinc-900 mb-4"
        onChange={(e) => setMethod(e.target.value)}
      >
        <option>Cash App</option>
        <option>PayPal</option>
        <option>Chime</option>
      </select>

      <input
        className="w-full p-3 rounded-xl bg-zinc-900 mb-4"
        placeholder="Cash App / Chime / PayPal"
        onChange={(e) => setTag(e.target.value)}
      />

      <button
        onClick={submitRequest}
        className="w-full bg-green-500 text-black p-3 rounded-xl font-bold"
      >
        Submit Withdrawal
      </button>
    </div>
  );
}
