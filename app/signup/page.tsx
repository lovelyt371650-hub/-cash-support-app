"use client";

import { useState } from "react";
import {
  createUserWithEmailAndPassword
} from "firebase/auth";

import { auth } from "@/lib/firebase";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signup = async () => {
    try {
      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      alert("Account created");
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="bg-zinc-900 p-8 rounded-3xl w-[350px]">
        <h1 className="text-3xl font-bold text-green-500 mb-6">
          Sign Up
        </h1>

        <input
          className="w-full p-3 rounded-xl bg-zinc-800 mb-4"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="w-full p-3 rounded-xl bg-zinc-800 mb-4"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={signup}
          className="w-full bg-green-500 text-black p-3 rounded-xl font-bold"
        >
          Create Account
        </button>
      </div>
    </div>
  );
}
