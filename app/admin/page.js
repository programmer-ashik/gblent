"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, ArrowRight } from "lucide-react";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (!res.ok) {
        setError("Invalid password. Please try again.");
        return;
      }

      router.push("/admin/dashboard");
    } catch {
      setError("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='min-h-screen bg-neutral-950 flex items-center justify-center px-4'>
      <div className='w-full max-w-md bg-white rounded-2xl p-8 shadow-2xl'>
        <div className='flex flex-col items-center gap-4 mb-8'>
          <div className='w-14 h-14 rounded-full bg-black text-white flex items-center justify-center'>
            <Lock className='w-6 h-6' />
          </div>
          <div className='text-center'>
            <h1 className='text-2xl font-semibold text-neutral-900'>
              Admin Dashboard
            </h1>
            <p className='text-sm text-neutral-500 mt-1'>
              Global Enterprise Content Management
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
          <div>
            <label className='text-xs uppercase tracking-wider text-neutral-500 font-semibold'>
              Password
            </label>
            <input
              type='password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className='mt-1.5 w-full border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black transition-colors'
              placeholder='Enter admin password'
            />
          </div>

          {error && (
            <p className='text-sm text-red-600 bg-red-50 px-4 py-2 rounded-lg'>
              {error}
            </p>
          )}

          <button
            type='submit'
            disabled={loading}
            className='inline-flex items-center justify-center gap-2 bg-black text-white font-semibold text-sm px-6 py-3.5 rounded-full hover:bg-neutral-800 transition-all disabled:opacity-50'
          >
            {loading ? "Signing in..." : "Sign In"}
            <ArrowRight className='w-4 h-4' />
          </button>
        </form>
      </div>
    </div>
  );
}
